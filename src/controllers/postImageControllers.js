const { PostImage } = require('../models');

// 1. Obtener todas las imágenes (GET /)
const getPostImages = async (req, res) => {
    try {
        const images = await PostImage.find().select('_id url post')
        .populate('post', 'description -_id');
        res.status(200).json(images);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al obtener las imágenes de los posteos', 
            error: error.message 
        });
    }
};

// 2. Obtener una imagen por ID (GET /:id)
const getPostImagen = async (req, res) => {
    try {
        // req.comment viene cargado desde checkPostImageExists
        await req.postImage.populate({path: 'post', select:'description -_id'})
        res.status(200).json(req.postImage);
    } catch (error) {
        res.status(500).json({ 
            error: "Error al obtener la imagen de posteo", 
            details: error.message 
        });
    }
};

// 3. Crear una nueva imagen de post (POST /)
const createPostImage = async (req, res) => {
    try {
        const newPostImage = new PostImage(req.body);
        await newPostImage.save();
        
        res.status(201).json({ 
            message: 'Imagen de posteo creada con éxito', 
            newPostImage 
        });
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al crear la imagen del posteo', 
            error: error.message 
        });
    }
};

// 4. Actualizar una imagen (PUT /:id)
const updatePostImage = async (req, res) => {
    try {
        // Copiamos las propiedades recibidas en req.body sobre la instancia req.postImage
        Object.assign(req.postImage, req.body);
        await req.postImage.save();

        res.status(200).json({ 
            message: 'Imagen modificada con éxito', 
            postImage: req.postImage 
        });
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al actualizar la imagen', 
            error: error.message 
        });
    }
};

// 5. Eliminar una imagen (DELETE /:id)
const deletePostImage = async (req, res) => {
    try {
        // Borramos directamente el documento que rescató el middleware
        await req.postImage.deleteOne();
        
        res.status(200).json({ message: 'Imagen de post eliminada con éxito' });
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al eliminar la imagen de post', 
            error: error.message 
        });
    }
};

module.exports = {
    getPostImages,
    getPostImagen,
    createPostImage,
    updatePostImage,
    deletePostImage
};