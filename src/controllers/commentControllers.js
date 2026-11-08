const { Comment } = require('../models');
const { getCommentLimitDate } = require('../utils/dateHelper')

const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      dateComment: { $gte: getCommentLimitDate() }
    }).select('_id text dateComment').populate('user', 'nickName -_id');

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los comentarios' });
  }
};

const getComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id).select(
      '_id text dateComment ').populate('user', 'nickName -_id')
    if (!comment) {
      return res.status(404).json({ message: 'Comentario no encontrado' })
    }
    res.status(200).json(comment)
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el comentario" });
  }
};

const createComment = async (req, res) => {
  try {
    const newComment = new Comment(req.body)
    await newComment.save()
    res.status(201).json({ message: 'Comentario creado con éxito', newComment });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el comentario' });
  }
};

const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!comment) {
      return res.status(404).json({ message: 'Comentario no encontrado' })
    }
    res.status(200).json({ message: 'Comentario modificado con éxito', comment });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el comentario' });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params
    const comment = await Comment.findByIdAndDelete(id)
    if (!comment) {
      return res.status(404).json({ message: 'Comentario no encontrado' })
    }
    res.status(200).json({ message: 'Comentario eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el comentario' });
  }
};

module.exports = {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment
};