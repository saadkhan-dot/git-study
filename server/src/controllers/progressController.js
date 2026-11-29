import Progress from '../models/Progress.js';

export const getMyProgress = async (req, res, next) => {
  try {
    const progress = await Progress.find({ userId: req.user._id }).populate(
      'conceptId',
      'title slug category shortDescription'
    );

    res.status(200).json({
      success: true,
      data: {
        progress,
        count: progress.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const markComplete = async (req, res, next) => {
  try {
    const { conceptId } = req.params;

    const existing = await Progress.findOne({
      userId: req.user._id,
      conceptId,
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Concept already marked as complete',
      });
    }

    const progress = await Progress.create({
      userId: req.user._id,
      conceptId,
    });

    res.status(201).json({
      success: true,
      data: {
        progress,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const markIncomplete = async (req, res, next) => {
  try {
    const { conceptId } = req.params;

    const progress = await Progress.findOneAndDelete({
      userId: req.user._id,
      conceptId,
    });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress record not found',
      });
    }

    res.status(200).json({
      success: true,
      data: null,
    });
  } catch (error) {
    next(error);
  }
};
