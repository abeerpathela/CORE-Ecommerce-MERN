const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const safeText = /^[\p{L}\p{N} .,'_-]+$/u;

function fail(response, errors) {
  return response.status(400).json({ message: 'Please check the submitted details', errors });
}

function clean(value) {
  return typeof value === 'string' ? value.trim().replace(/[<>]/g, '') : value;
}

export function validateSignup(request, response, next) {
  const fields = ['firstname', 'lastname', 'username', 'email', 'password'];
  request.body = Object.fromEntries(fields.map((field) => [field, clean(request.body[field])]));
  const errors = {};
  if (!request.body.firstname || request.body.firstname.length < 2 || !safeText.test(request.body.firstname)) errors.firstname = 'Use at least 2 valid characters';
  if (!request.body.lastname || request.body.lastname.length < 2 || !safeText.test(request.body.lastname)) errors.lastname = 'Use at least 2 valid characters';
  if (!/^[a-zA-Z0-9_.-]{3,30}$/.test(request.body.username || '')) errors.username = 'Use 3–30 letters, numbers, dots, dashes, or underscores';
  if (!emailPattern.test(request.body.email || '')) errors.email = 'Enter a valid email address';
  if (!request.body.password || request.body.password.length < 8 || request.body.password.length > 128) errors.password = 'Use 8–128 characters';
  if (Object.keys(errors).length) return fail(response, errors);
  request.body.username = request.body.username.toLowerCase();
  request.body.email = request.body.email.toLowerCase();
  next();
}

export function validateLogin(request, response, next) {
  request.body = {
    username: clean(request.body.username),
    password: request.body.password,
  };
  const errors = {};
  if (!request.body.username || request.body.username.length > 100) errors.username = 'Enter your username or email';
  if (!request.body.password || request.body.password.length > 128) errors.password = 'Enter your password';
  if (Object.keys(errors).length) return fail(response, errors);
  next();
}

export function validateProductQuery(request, response, next) {
  const page = Number.parseInt(request.query.page || '1', 10);
  const limit = Number.parseInt(request.query.limit || '12', 10);
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(limit) || limit < 1 || limit > 50) {
    return fail(response, { pagination: 'Page must be positive and limit must be between 1 and 50' });
  }
  request.query.page = page;
  request.query.limit = limit;
  request.query.search = clean(request.query.search || '').slice(0, 80);
  request.query.category = clean(request.query.category || '').slice(0, 50);
  next();
}

export function validateProductId(request, response, next) {
  if (!/^[a-z0-9-]{2,80}$/i.test(request.params.id)) return fail(response, { id: 'Invalid product identifier' });
  next();
}
