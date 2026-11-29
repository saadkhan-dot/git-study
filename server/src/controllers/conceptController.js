import Concept from '../models/Concept.js';

export const getAllConcepts = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (category) {
      filter.category = category;
    }

    const concepts = await Concept.find(filter)
      .select('title slug category shortDescription')
      .sort({ createdAt: -1 });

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

export const getConceptBySlug = async (req, res, next) => {
  try {
    const concept = await Concept.findOne({ slug: req.params.slug });

    if (!concept) {
      return res.status(404).json({
        success: false,
        message: 'Concept not found',
      });
    }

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

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Concept.distinct('category');

    res.status(200).json({
      success: true,
      data: {
        categories,
      },
    });
  } catch (error) {
    next(error);
  }
};
