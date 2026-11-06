const { PostImage, Post } = require('../models');

const getPostImages = async (req, res) => {
    try {
        const images = await PostImage.findAll({
            attributes: ['id', 'url', 'postId'],
            include: [
                {
                    model: Post,
                    as: 'post',
                    attributes: ['description', 'datePost']
                }
            ]
        });

        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las imágenes de los posteos' });
    }
};

const getPost = (req, res) => {
    res.status(200).json(req.postImage);
};

const createPostImage = async (req, res) => {
    try {
        const newPostImage = await PostImage.create(req.body);

        res.status(201).json({
            message: 'Imagen creada con éxito',
            postImage: newPostImage
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la imagen del posteo' });
    }
};

const updatePostImage = async (req, res) => {
    try {
        await req.postImage.update(req.body);

        res.status(200).json({
            message: 'Imagen modificada con éxito',
            postImage: req.postImage
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la imagen' });
    }
};

const deletePostImage = async (req, res) => {
    try {
        await req.postImage.destroy();

        res.status(200).json({ message: 'Imagen eliminada con éxito' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la imagen' });
    }
};

module.exports = {
    getPostImages,
    getPost,
    createPostImage,
    updatePostImage,
    deletePostImage
};