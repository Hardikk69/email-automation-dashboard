// Static files are served by the assets layer; anything else falls through here.
export default {
  fetch(req, env) {
    return env.ASSETS.fetch(new URL('/dashboard', req.url));
  },
};
