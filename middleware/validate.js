const { z } = require('zod');

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

const reviewSchema = z.object({
  review: z.string().min(1, 'Review must not be empty'),
});

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const message = result.error.errors[0].message;
    return res.status(400).json({ error: message });
  }
  req.body = result.data;
  next();
};

module.exports = { validate, registerSchema, loginSchema, reviewSchema };
