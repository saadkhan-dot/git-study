import mongoose from 'mongoose';

const conceptSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
    },
    whatIsIt: {
      type: String,
      required: [true, 'whatIsIt is required'],
    },
    whyUsed: {
      type: String,
      required: [true, 'whyUsed is required'],
    },
    howItWorks: {
      type: String,
      required: [true, 'howItWorks is required'],
    },
    implementation: {
      type: String,
      required: [true, 'implementation is required'],
    },
    codeExample: {
      type: String,
      required: [true, 'codeExample is required'],
    },
    realWorldApplication: {
      type: String,
      required: [true, 'realWorldApplication is required'],
    },
    relatedConcepts: {
      type: [String],
    },
  },
  { timestamps: true }
);

conceptSchema.pre('validate', function (next) {
  if (this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
  }
  next();
});

conceptSchema.index({ title: 'text', shortDescription: 'text' });

const Concept = mongoose.model('Concept', conceptSchema);

export default Concept;
