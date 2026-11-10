const { Comment } = require('../models');
const { getCommentLimitDate } = require('../utils/dateHelper');

// 1. Obtener todos los comentarios con filtro de fecha (GET /)
const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      dateComment: { $gte: getCommentLimitDate() }
    }).select('_id text dateComment').populate('user', 'nickName -_id')
      .populate('post', 'description -_id');

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los comentarios', error: error.message });
  }
};

// 2. Obtener un comentario por ID (GET /:id)
const getComment = async (req, res) => {
  try {
    // req.comment viene cargado desde checkCommentExists
    await req.comment.populate([
      { path: 'user', select: 'nickName -_id' },
      { path: 'post', select: 'description -_id' }
    ]);
    res.status(200).json(req.comment);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el comentario", details: error.message });
  }
};

// 3. Crear un comentario (POST /)
const createComment = async (req, res) => {
  try {
    const newComment = new Comment(req.body);
    await newComment.save();
    res.status(201).json({ message: 'Comentario creado con éxito', newComment });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el comentario', error: error.message });
  }
};

// 4. Actualizar un comentario (PUT /:id)
const updateComment = async (req, res) => {
  try {
    // Copiamos req.body sobre la instancia req.comment
    Object.assign(req.comment, req.body);
    await req.comment.save();

    res.status(200).json({ message: 'Comentario modificado con éxito', comment: req.comment });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el comentario', error: error.message });
  }
};

// 5. Eliminar un comentario (DELETE /:id)
const deleteComment = async (req, res) => {
  try {
    // Borramos el post precargado por checkPostExists.
    // Al ejecutar deleteOne(), Mongoose dispara automáticamente el hook 'pre' borrando Comment y Postimage.
    await req.comment.deleteOne();
    res.status(200).json({ message: 'Comentario eliminado con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el comentario', error: error.message });
  }
};

module.exports = {
  getComments,
  getComment,
  createComment,
  updateComment,
  deleteComment
};