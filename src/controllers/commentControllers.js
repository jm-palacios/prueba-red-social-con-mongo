const { Comment, Post, User } = require('../models');
 
const getComments = async (req, res) => {
  try {
    const comments = await Comment.findAll({
      attributes: ['id', 'text', 'dateComment', 'postId', 'userId'], 
      include: [
        {
          model: Post,
          as: 'post',
          attributes: ['description', 'datePost'] 
        },
        {
          model: User,
          as: 'user',
          attributes: ['nickName', 'name'] 
        }
      ]
    });
    
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los comentarios' });
  }
};
 
const getComment = (req, res) => {
  res.status(200).json(req.comment);
};
 
const createComment = async (req, res) => {
  try {
    const newComment = await Comment.create(req.body);
    
    res.status(201).json({
      message: 'Comentario creado con éxito',
      comment: newComment
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el comentario' });
  }
};
 
const updateComment = async (req, res) => {
  try {
    await req.comment.update(req.body);

    res.status(200).json({
      message: 'Comentario modificado con éxito',
      comment: req.comment
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el comentario' });
  }
};

const deleteComment = async (req, res) => {
  try {
    await req.comment.destroy();
    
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