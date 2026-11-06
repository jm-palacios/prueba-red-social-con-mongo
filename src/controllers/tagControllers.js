const { Tag, Post } = require('../models');
 
const getTags = async (req, res) => {
  try {
    const tags = await Tag.findAll({
      include: [
        {
          model: Post,
          as: 'posts', 
          attributes: ['id', 'description'],
          through: { attributes: [] }  
        }
      ]
    });
    res.status(200).json(tags);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las etiquetas' });
  }
};
 
const getTag = (req, res) => {
  res.status(200).json(req.tag);
};

const createTag = async (req, res) => {
  try {
    const newTag = await Tag.create(req.body);
    res.status(201).json({
      message: 'Etiqueta creada con éxito',
      tag: newTag
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la etiqueta' });
  }
};
 
const updateTag = async (req, res) => {
  try {
    await req.tag.update(req.body);
    res.status(200).json({
      message: 'Etiqueta modificada con éxito',
      tag: req.tag
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la etiqueta' });
  }
};
 
const deleteTag = async (req, res) => {
  try {
    await req.tag.destroy();
    res.status(200).json({ message: 'Etiqueta eliminada con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la etiqueta' });
  }
};

module.exports = {
  getTags,
  getTag,
  createTag,
  updateTag,
  deleteTag
};