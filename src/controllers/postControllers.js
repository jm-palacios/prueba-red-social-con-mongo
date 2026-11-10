const { Comment, Post } = require("../models");
const { getCommentLimitDate } = require('../utils/dateHelper');

// 1. Obtener todos los posts (GET /)
const getPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .select('_id description datePost')
            .populate('user', 'nickName -_id');
            
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los posteos', error: error.message });
    }
};

// 2. Obtener un post por ID con comentarios filtrados por fecha (GET /:id)
const getPost = async (req, res) => {
    try {
        // req.post viene cargado neutro desde checkPostExists
        const postId = req.post._id;

        // Populamos la información básica del usuario creador del post
        await req.post.populate('user', 'nickName -_id');

        // Consultamos los comentarios filtrando con el helper de fechas
        const comments = await Comment.find({
            post: postId,
            dateComment: { $gte: getCommentLimitDate() }
        }).select('_id text user dateComment').populate('user', 'nickName _id');

        // Formateamos la respuesta del post limpiando campos si se requiere
        const postData = {
            _id: req.post._id,
            description: req.post.description,
            datePost: req.post.datePost,
            user: req.post.user
        };

        res.status(200).json({ post: postData, comments });
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el posteo", error: error.message });
    }
};

// 3. Crear Post (POST /)
const createPost = async (req, res) => {
    try {
        const newPost = new Post(req.body);
        await newPost.save();
        res.status(201).json({ message: 'Post creado con exito!!!', newPost });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el post', error: error.message });
    }
};

// 4. Actualizar Post (PUT /:id)
const updatePost = async (req, res) => {
    try {
        // Copiamos req.body sobre la instancia req.post y guardamos
        Object.assign(req.post, req.body);
        await req.post.save();

        res.status(200).json({ message: 'Post modificado con exito!!!', post: req.post });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el post', error: error.message });
    }
};

// 5. Eliminar Post (DELETE /:id)
const deletePost = async (req, res) => {
    try {
        // Borramos directamente el documento capturado por el middleware
        await req.post.deleteOne();
        res.status(200).json({ message: 'Post eliminado con exito!!!' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el post', error: error.message });
    }
};

// --- Gestión de Tags en Post ---

// 6. Agregar Tags al Post (POST /:postId/tags)
const addTagsToPost = async (req, res) => {
    try {
        const { tagIds } = req.body; // Arreglo de IDs de tags a vincular

        // Agregamos sin duplicar usando $addToSet sobre req.post
        req.post.tags.push(...tagIds.filter(id => !req.post.tags.includes(id)));
        await req.post.save();

        await req.post.populate('tags', 'nameTag');

        return res.status(200).json({ 
            message: 'Etiquetas agregadas con exito al posteo', 
            post: req.post 
        });
    } catch (error) {
        return res.status(500).json({ message: 'Error al agregar etiquetas al posteo', error: error.message });
    }
};

// 7. Remover un Tag del Post (DELETE /:postId/tags/:tagId)
const removeTagFromPost = async (req, res) => {
    try {
        const { tagId } = req.params;

        // Filtramos el array de tags que tenía req.post
        req.post.tags = req.post.tags.filter(t => t.toString() !== tagId);
        await req.post.save();

        return res.status(200).json({ 
            message: 'Etiqueta removida del post con éxito', 
            post: req.post 
        });
    } catch (error) {
        return res.status(500).json({ message: 'Error al remover la etiqueta del post', error: error.message });
    }
};

module.exports = {
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost,
    addTagsToPost,
    removeTagFromPost
};