const { Post, Comment } = require("../models");
const { getCommentLimitDate } = require('../utils/dateHelper')

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find().select(
            '_id description datePost').populate(
                'user', 'nickName -_id')
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los posteos' });
    }
};


const getPost = async (req, res) => {
    try {
        const { id } = req.params
        const post = await Post.findById(id).select(
            '_id description datePost '
        ).populate('user', 'nickName -_id')
        if (!post) {
            return res.status(404).json({ message: 'Posteo no encontrado' })
        }
        const comments = await Comment.find({
            post: id,
            dateComment: { $gte: getCommentLimitDate() }
        }).select('_id text user dateComment').populate('user', 'nickName _id')
        res.status(200).json({post, comments})
    } catch (error) {
        res.status(500).json({ error: "Error al obtener el posteo" });;
    }
};

const createPost = async (req, res) => {
    try {
        const newPost = new Post(req.body)
        await newPost.save()
        res.status(201).json({ message: 'Post creado con exito!!!', newPost });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el post' });
    }
};

const updatePost = async (req, res) => {
    try {
        const post = await Post.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!post) {
            return res.status(404).json({ message: 'Posteo no encontrado' })
        }
        res.status(200).json({ message: 'Post modificado con exito!!!', post });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el post' });
    }
};

const deletePost = async (req, res) => {
    try {
        const { id } = req.params
        const post = await Post.findByIdAndDelete(id)
        if (!post) {
            return res.status(404).json({ message: 'Posteo no encontrado' })
        }
        res.status(200).json({ message: 'Post eliminado con exito!!!' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el post' });
    }
};


// Asociar Tags a Posts

const addTagsToPost = async (req, res) => {
    try {
        const { postId } = req.params
        const { tagIds } = req.body
        const updatePost = await Post.findByIdAndUpdate(
            postId,
            { $addToSet: { tags: { $each: tagIds } } },
            { new: true }
        ).populate('tags', 'name')
        if (!updatePost) {
            return res.status(404).json({ message: 'Publicación no encontrada' })
        }
        return res.status(200).json({ message: 'Etiquetas agregadas con exito al posteo', post: updatePost })
    } catch (error) {
        return res.status(500).json({ message: 'Error al agregar etiquetas al posteo' });
    }
};

const removeTagFromPost = async (req, res) => {
    try {
        const { postId, tagId } = req.params;
        const updatePost = await Post.findByIdAndDelete(
            postId,
            { $pull: { tags: tagId } },
            { new: true }
        );
        if (!updatedPost) {
            return res.status(404).json({ message: 'Publicación no encontrada' });
        }
        return res.status(200).json({ message: 'Etiqueta removida del post con éxito', post: updatePost });
    } catch (error) {
        return res.status(500).json({ message: 'Error al remover la etiqueta del post' });
    }
}

module.exports = {
    getPosts,
    getPost,
    createPost,
    updatePost,
    deletePost,
    addTagsToPost,
    removeTagFromPost
}