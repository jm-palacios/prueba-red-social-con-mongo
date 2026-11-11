const client = require("../redis/redis");

const checkCache = async (req, res, next) => {
  try {
    const id = req.params.id ?? -1;
    const data = await client.get(id);
    if (data) {
      // cache hit: respondemos sin ejecutar el handler de la ruta
      return res.status(200).json(JSON.parse(data));
    }
    next();
  } catch (err) {
    next(err);
  }
};

const saveCache = (req, res, next) => {
  const id = req.params.id;
  const ttl = Number(process.env.CACHE_TTL_SEGUNDOS) || 120;

  const originalJson = res.json.bind(res);

  res.json = (data) => {
    if (res.statusCode === 200) {
      client.setEx(id, ttl, JSON.stringify(data))
        .catch(err => console.log("Error al guardar en Redis:", err));
    }

    return originalJson(data);
  };

  next();
};

const deleteCache = async (req, res, next) => {
  try {
    const ids = new Set();

    if (req.post?._id) {
      ids.add(req.post._id.toString());
    }

    if (req.comment?.post) {
      ids.add(req.comment.post.toString());
    }

    if (req.postImage?.post) {
      ids.add(req.postImage.post.toString());
    }

    if (req.body?.post) {
      ids.add(req.body.post);
    }

    for (const id of ids) {
      await client.del(id);
    }

    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { checkCache, saveCache, deleteCache };