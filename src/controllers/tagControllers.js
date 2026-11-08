const { Tag } = require('../models');

const getTags = async (req, res) => {
  try {
    const tags = await Tag.find().select(
      '_id nameTag ')
    res.status(200).json(tags);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las etiquetas' });
  }
};

const getTag = async (req, res) => {
  try {
    const tag = await Tag.findById(req.params.id).select(
      '_id nameTag '
    )
    if (!tag) {
      return res.status(404).json({ message: 'Etiqueta no encontrado' })
    }
    res.status(200).json(tag)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el etiqueta" });
  }
};

const createTag = async (req, res) => {
  try {
    const newTag = new Tag(req.body);
    await newTag.save()
    res.status(201).json({ message: 'Etiqueta creada con éxito', tag: newTag });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la etiqueta' });
  }
};

const updateTag = async (req, res) => {
  try {
    const tag = await Tag.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!tag) {
      return res.status(404).json({ message: 'Etiqueta no encontrada' })
    }
    res.status(200).json({ message: 'Etiqueta modificada con éxito', tag });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la etiqueta' });
  }
};

const deleteTag = async (req, res) => {
  try {
    const {id} = req.params
    const tag = await Tag.findByIdAndDelete(id);
    if(!tag){
      return res.status(404).json({message: 'Etiqueta no encontrada'})
    }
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