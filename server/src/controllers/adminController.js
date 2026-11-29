import Concept from '../models/Concept.js';
import Progress from '../models/Progress.js';

export const getAllConcepts = async (req, res, next) => {
  try {
    const concepts = await Concept.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        concepts,
        count: concepts.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const createConcept = async (req, res, next) => {
  try {
    const requiredFields = [
      'title',
      'category',
      'shortDescription',
      'whatIsIt',
      'whyUsed',
      'howItWorks',
      'implementation',
      'codeExample',
      'realWorldApplication',
    ];

    const missing = requiredFields.filter((field) => !req.body[field]);

    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`,
      });
    }

    const concept = await Concept.create(req.body);

    res.status(201).json({
      success: true,
      data: {
        concept,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateConcept = async (req, res, next) => {
  try {
    const concept = await Concept.findById(req.params.id);

    if (!concept) {
      return res.status(404).json({
        success: false,
        message: 'Concept not found',
      });
    }

    Object.assign(concept, req.body);
    await concept.save();

    res.status(200).json({
      success: true,
      data: {
        concept,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteConcept = async (req, res, next) => {
  try {
    const concept = await Concept.findByIdAndDelete(req.params.id);

    if (!concept) {
      return res.status(404).json({
        success: false,
        message: 'Concept not found',
      });
    }

    await Progress.deleteMany({ conceptId: req.params.id });

    res.status(200).json({
      success: true,
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
