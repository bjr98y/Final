const db = require("../db/connection");
const mapProperties = require("../utils/map-properties");

const addCritic = mapProperties({
  critic_critic_id: "critic.critic_id",
  critic_preferred_name: "critic.preferred_name",
  critic_surname: "critic.surname",
  critic_organization_name: "critic.organization_name",
  critic_created_at: "critic.created_at",
  critic_updated_at: "critic.updated_at",
});


async function list(is_showing) {
  return db("movies")
    .select("movies.*")
    .modify((queryBuilder) => {
      if (is_showing) {
        queryBuilder
          .join(
            "movies_theaters",
            "movies.movie_id",
            "movies_theaters.movie_id"
          )
          .where({ "movies_theaters.is_showing": true })
          .groupBy("movies.movie_id");
      }
    });
}

async function list_theaters(movie_id) {
  return db("theaters")
    .select("theaters.*")
    .join("movies_theaters", "theaters.theater_id", "movies_theaters.theater_id")
    .where({ "movies_theaters.movie_id": movie_id });
}

async function read(movie_id) {
  return db("movies").select("*").where({ movie_id }).first();
  
}

async function list_reviews(movie_id) {
  return db("reviews")
    .select(
      "reviews.*",
      { critic_critic_id: "critics.critic_id" },
      { critic_preferred_name: "critics.preferred_name" },
      { critic_surname: "critics.surname" },
      { critic_organization_name: "critics.organization_name" },
      { critic_created_at: "critics.created_at" },
      { critic_updated_at: "critics.updated_at" }
    )
    .join("critics", "reviews.critic_id", "critics.critic_id")
    .where({ "reviews.movie_id": movie_id })
    .then((reviews) => reviews.map(addCritic));
}

module.exports = {
  list,
  read,
  list_theaters,
  list_reviews,
};
