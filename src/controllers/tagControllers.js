const { Tag } = require('../models');

// 1. Obtener todas las etiquetas (GET /)
const getTags = async (req, res) => {
  try {
    const tags = await Tag.find().select('_id nameTag');
    res.status(200).json(tags);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las etiquetas', error: error.message });
  }
};

// 2. Obtener una etiqueta por ID (GET /:id)
const getTag = async (req, res) => {
  try {
    // req.tag viene cargado directamente desde checkTagExists
    res.status(200).json(req.tag);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener la etiqueta", details: error.message });
  }
};

// 3. Crear una etiqueta (POST /)
const createTag = async (req, res) => {
  try {
    const newTag = new Tag(req.body);
    await newTag.save();
    res.status(201).json({ message: 'Etiqueta creada con éxito', tag: newTag });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la etiqueta', error: error.message });
  }
};

// 4. Actualizar una etiqueta (PUT /:id)
const updateTag = async (req, res) => {
  try {
    // Copiamos req.body sobre la instancia req.tag
    Object.assign(req.tag, req.body);
    await req.tag.save();

    res.status(200).json({ message: 'Etiqueta modificada con éxito', tag: req.tag });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la etiqueta', error: error.message });
  }
};

// 5. Eliminar una etiqueta (DELETE /:id)
const deleteTag = async (req, res) => {
  try {
    // Borramos la instancia precargada en req.tag
    await req.tag.deleteOne();
    res.status(200).json({ message: 'Etiqueta eliminada con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la etiqueta', error: error.message });
  }
};

module.exports = {
  getTags,
  getTag,
  createTag,
  updateTag,
  deleteTag
};