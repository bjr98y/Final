const service = require("./movies.service");
const asyncErrorBoundary = require("../errors/asyncErrorBoundary");

async function movieExists(request, response, next) {
  const { movieId } = request.params;

  const movie = await service.read(movieId);
  if (movie) {
    response.locals.movie = movie;
    return next();
  }
  return next({ status: 404, message: `Movie cannot be found.` });
}

async function read(request, response) {
  
  response.json({ data: response.locals.movie });
}

async function list(request, response) {
  const { is_showing } = request.query;
  const data = await service.list(is_showing);
  response.json({ data });
}

async function list_theaters(request, response) {
  const { movieId } = request.params;
  const data = await service.list_theaters(movieId);
  response.json({ data });
}

async function list_reviews(request, response) {
  const { movieId } = request.params;
  const data = await service.list_reviews(movieId);
  response.json({ data });
}
module.exports = {
  list: [asyncErrorBoundary(list)],
  read: [asyncErrorBoundary(movieExists), read],
  list_theaters: [asyncErrorBoundary(movieExists), asyncErrorBoundary(list_theaters)],
  list_reviews: [asyncErrorBoundary(movieExists), asyncErrorBoundary(list_reviews)],
};
