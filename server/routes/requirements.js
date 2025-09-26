const express = require('express');
const router = express.Router();
const Requirement = require('../models/Requirement');
const aiService = require('../services/aiService');

// POST /api/requirements/analyze
router.post('/analyze', async (req, res) => {
  try {
    const { description } = req.body;
    
    if (!description || description.trim().length === 0) {
      return res.status(400).json({ 
        error: 'App description is required' 
      });
    }

    // Use AI service to analyze requirements
    const analysis = await aiService.analyzeRequirements(description);
    
    // Save to database
    const requirement = new Requirement({
      appName: analysis.appName,
      description: description,
      entities: analysis.entities,
      roles: analysis.roles,
      features: analysis.features
    });
    
    await requirement.save();
    
    res.json({
      success: true,
      data: {
        id: requirement._id,
        appName: analysis.appName,
        entities: analysis.entities,
        roles: analysis.roles,
        features: analysis.features
      }
    });
  } catch (error) {
    console.error('Requirements analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze requirements',
      details: error.message 
    });
  }
});

// GET /api/requirements/:id
router.get('/:id', async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id);
    
    if (!requirement) {
      return res.status(404).json({ error: 'Requirement not found' });
    }
    
    res.json({
      success: true,
      data: requirement
    });
  } catch (error) {
    console.error('Get requirement error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch requirement',
      details: error.message 
    });
  }
});

// GET /api/requirements
router.get('/', async (req, res) => {
  try {
    const requirements = await Requirement.find()
      .sort({ createdAt: -1 })
      .limit(10);
    
    res.json({
      success: true,
      data: requirements
    });
  } catch (error) {
    console.error('Get requirements error:', error);
    res.status(500).json({ 
      error: 'Failed to fetch requirements',
      details: error.message 
    });
  }
});

module.exports = router;
