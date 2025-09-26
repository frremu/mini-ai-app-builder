const express = require('express');
const router = express.Router();
const GeneratedUI = require('../models/GeneratedUI');
const Requirement = require('../models/Requirement');

// POST /api/ui/generate
router.post('/generate', async (req, res) => {
  try {
    const { requirementId } = req.body;
    
    if (!requirementId) {
      return res.status(400).json({ 
        error: 'Requirement ID is required' 
      });
    }

    // Get the requirement
    const requirement = await Requirement.findById(requirementId);
    if (!requirement) {
      return res.status(404).json({ error: 'Requirement not found' });
    }

    // Generate UI configuration
    const uiConfig = generateUIConfig(requirement);
    
    // Save generated UI
    const generatedUI = new GeneratedUI({
      requirementId: requirement._id,
      uiConfig: uiConfig
    });
    
    await generatedUI.save();
    
    res.json({
      success: true,
      data: {
        id: generatedUI._id,
        requirementId: requirement._id,
        uiConfig: uiConfig
      }
    });
  } catch (error) {
    console.error('UI generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate UI',
      details: error.message 
    });
  }
});

// GET /api/ui/:requirementId
router.get('/:requirementId', async (req, res) => {
  try {
    const generatedUI = await GeneratedUI.findOne({ 
      requirementId: req.params.requirementId 
    });
    
    if (!generatedUI) {
      return res.status(404).json({ error: 'Generated UI not found' });
    }
    
    res.json({
      success: true,
      data: generatedUI
    });
  } catch (error) {
    console.error('Get UI error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch generated UI',
      details: error.message 
    });
  }
});

function generateUIConfig(requirement) {
  const { appName, entities, roles, features } = requirement;
  
  // Generate navigation structure
  const navigation = {
    type: 'tabs',
    items: roles.map(role => ({
      id: role.toLowerCase(),
      label: role,
      content: generateRoleContent(role, entities, features)
    }))
  };
  
  // Generate forms for each entity
  const forms = entities.map(entity => ({
    id: entity.name.toLowerCase(),
    title: `${entity.name} Management`,
    fields: entity.fields.map(field => ({
      id: field.name,
      label: field.name.charAt(0).toUpperCase() + field.name.slice(1),
      type: getFieldType(field.type),
      required: field.required,
      placeholder: `Enter ${field.name}`
    })),
    actions: [
      { type: 'submit', label: 'Save', variant: 'primary' },
      { type: 'reset', label: 'Clear', variant: 'secondary' }
    ]
  }));
  
  // Generate data tables for viewing records
  const tables = entities.map(entity => ({
    id: `${entity.name.toLowerCase()}-table`,
    title: `${entity.name}s`,
    columns: entity.fields.map(field => ({
      key: field.name,
      label: field.name.charAt(0).toUpperCase() + field.name.slice(1),
      sortable: true
    })),
    actions: [
      { type: 'edit', label: 'Edit', icon: 'edit' },
      { type: 'delete', label: 'Delete', icon: 'delete' }
    ]
  }));
  
  return {
    appName,
    navigation,
    forms,
    tables,
    features: features.map(feature => ({
      id: feature.toLowerCase().replace(/\s+/g, '-'),
      label: feature,
      type: 'button',
      variant: 'outline'
    }))
  };
}

function generateRoleContent(role, entities, features) {
  const roleContent = {
    Teacher: {
      forms: entities.filter(e => ['Course', 'Grade'].includes(e.name)),
      tables: entities.filter(e => ['Student', 'Course', 'Grade'].includes(e.name)),
      features: features.filter(f => f.includes('Add') || f.includes('Manage'))
    },
    Student: {
      forms: entities.filter(e => e.name === 'Student'),
      tables: entities.filter(e => ['Course', 'Grade'].includes(e.name)),
      features: features.filter(f => f.includes('View') || f.includes('Enroll'))
    },
    Admin: {
      forms: entities,
      tables: entities,
      features: features
    }
  };
  
  return roleContent[role] || {
    forms: entities,
    tables: entities,
    features: features
  };
}

function getFieldType(type) {
  const typeMap = {
    'string': 'text',
    'number': 'number',
    'date': 'date',
    'email': 'email',
    'boolean': 'checkbox'
  };
  return typeMap[type] || 'text';
}

module.exports = router;
