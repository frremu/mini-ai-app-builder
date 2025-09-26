const axios = require('axios');

class AIService {
  constructor() {
    this.apiKey = process.env.HUGGING_FACE_API_KEY;
    this.baseURL = 'https://api-inference.huggingface.co/models';
  }

  async analyzeRequirements(description) {
    try {
      // Use a text generation model to extract structured information
      const prompt = `Analyze this app description and extract structured information in JSON format:
      
Description: "${description}"

Extract and return ONLY a JSON object with these fields:
{
  "appName": "extracted app name",
  "entities": [
    {
      "name": "entity name",
      "fields": [
        {"name": "field name", "type": "string|number|date|email", "required": true/false}
      ]
    }
  ],
  "roles": ["role1", "role2", "role3"],
  "features": ["feature1", "feature2", "feature3"]
}

Return only the JSON, no other text.`;

      const response = await axios.post(
        `${this.baseURL}/microsoft/DialoGPT-medium`,
        {
          inputs: prompt,
          parameters: {
            max_length: 500,
            temperature: 0.7,
            return_full_text: false
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Parse the AI response and extract JSON
      const aiResponse = response.data[0]?.generated_text || response.data;
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      } else {
        // Fallback parsing if AI doesn't return perfect JSON
        return this.parseFallbackResponse(description);
      }
    } catch (error) {
      console.error('AI Service Error:', error);
      // Return fallback analysis if AI service fails
      return this.parseFallbackResponse(description);
    }
  }

  parseFallbackResponse(description) {
    // Simple fallback parsing when AI service is unavailable
    const words = description.toLowerCase();
    
    // Extract potential app name (first few words)
    const appName = description.split(' ').slice(0, 3).join(' ') || 'My App';
    
    // Extract entities based on common patterns
    const entities = [];
    if (words.includes('student') || words.includes('user')) {
      entities.push({
        name: 'User',
        fields: [
          { name: 'name', type: 'string', required: true },
          { name: 'email', type: 'email', required: true },
          { name: 'age', type: 'number', required: false }
        ]
      });
    }
    if (words.includes('course') || words.includes('class')) {
      entities.push({
        name: 'Course',
        fields: [
          { name: 'title', type: 'string', required: true },
          { name: 'code', type: 'string', required: true },
          { name: 'credits', type: 'number', required: false }
        ]
      });
    }
    if (words.includes('grade') || words.includes('score')) {
      entities.push({
        name: 'Grade',
        fields: [
          { name: 'student', type: 'string', required: true },
          { name: 'course', type: 'string', required: true },
          { name: 'grade', type: 'number', required: true }
        ]
      });
    }
    
    // Extract roles
    const roles = [];
    if (words.includes('teacher') || words.includes('instructor')) roles.push('Teacher');
    if (words.includes('student') || words.includes('learner')) roles.push('Student');
    if (words.includes('admin') || words.includes('administrator')) roles.push('Admin');
    
    // Extract features
    const features = [];
    if (words.includes('add') || words.includes('create')) features.push('Add Records');
    if (words.includes('view') || words.includes('see')) features.push('View Records');
    if (words.includes('manage') || words.includes('edit')) features.push('Manage Records');
    if (words.includes('report') || words.includes('analytics')) features.push('Generate Reports');
    
    return {
      appName,
      entities: entities.length > 0 ? entities : [c{
        name: 'Item',
        fields: [
          { name: 'name', type: 'string', required: true },
          { name: 'description', type: 'string', required: false }
        ]
      }],
      roles: roles.length > 0 ? roles : ['User'],
      features: features.length > 0 ? features : ['Basic CRUD Operations']
    };
  }
}

module.exports = new AIService();
