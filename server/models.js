const m = require('mongoose'), S = m.Schema;
module.exports = {
  Blog: m.model('Blog', new S({ slug: { type: String, unique: true }, title: String, excerpt: String, emoji: String, keywords: [String], body: [String], mins: Number, order: Number })),
  Guide: m.model('Guide', new S({}, { strict: false })),
  Enquiry: m.model('Enquiry', new S({ name: String, email: String, phone: String, course: String }, { timestamps: true })),
};
