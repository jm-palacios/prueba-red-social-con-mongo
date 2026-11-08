const { PostImage } = require('../models');

const getPostImages = async (req, res) => {
    try {
        const images = await PostImage.find().select(
            '_id url');
        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener las imágenes de los posteos' });
    }
};

const getPostImagen = async (req, res) => {
    try {
        const postImage = await PostImage.findById(req.params.id).select(
            '_id url '
        )
        if (!postImage) {
            return res.status(404).json({ message: 'Imagen de posteo no encontrada' })
        }
        res.status(200).json(postImage)
    } catch (error) {
        res.status(500).json({ error: "Error al obtener la imagen de posteo" });
    }
};

const createPostImage = async (req, res) => {
    try {
        const newPostImage = new PostImage(req.body);
        await newPostImage.save()
        res.status(201).json({ message: 'Imagen de posteo creada con éxito', newPostImage });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la imagen del posteo', error: error.message });
    }
};

const updatePostImage = async (req, res) => {
    try {
        const postImage = await PostImage.findByIdAndUpdate(
            res.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if(!postImage){
             return res.status(404).json({ message: 'Imagen de posteo no encontrado' })
        }
        res.status(200).json({message: 'Imagen modificada con éxito', postImage});
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar la imagen' });
    }
};

const deletePostImage = async (req, res) => {
    try {
        const {id} = req.params
        const postImage = await PostImage.findByIdAndDelete(id)
        if(!postImage){
            return res.status(404).json({ message: 'Imagen de post no encontrada' })
        }
        res.status(200).json({ message: 'Imagen de post eliminada con éxito' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar la imagen de post' });
    }
};

module.exports = {
    getPostImages,
    getPostImagen,
    createPostImage,
    updatePostImage,
    deletePostImage
};