const { Post, Tag, Comment, PostImage, User } = require("../models");

const getPosts = async (req, res) => {
    try {
        const posts = await Post.findAll({
            attributes: ['id', 'description', 'datePost'],
            include: [
                {
                    model: Tag,
                    as: 'tags',
                    attributes: ['nameTag']
                },
                {
                    model: User,
                    as: 'user',
                    attributes: ['nickName', 'name']
                },
                {
                    model: Comment,
                    as: 'comments',
                    attributes: ['text', 'dateComment', 'userId'],
                    include: [
                        {
                            model: User,
                            as: "user",
                            attributes: ["nickName", "name"]
                        }
                    ]
                },
                {
                    model: PostImage,
                    as: 'postImages',
                    attributes: ['url']
                }
            ]
        });

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los posts' });
    }
};


const getPost = async (req, res) => {
    res.status(200).json(req.post);
};

const createPost = async (req, res) => {
    try {
        const newPost = await Post.create(req.body);
        res.status(201).json({
            message: 'Post creado con exito!!!',
            post: newPost
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el post' });
    }
};

const updatePost = async (req, res) => {
    try {
        await req.post.update(req.body);
        res.status(200).json({
            message: 'Post modificado con exito!!!',
            post: req.post
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al actualizar el post' });
    }
};

const deletePost = async (req, res) => {
    try {
        await req.post.destroy();
        res.status(200).json({ message: 'Post eliminado con exito!!!' });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el post' });
    }
};


// Asociar Tags a Posts

const addTagsToPost = async (req, res) => {
    try {
        const { tagIds } = req.body;
        await req.post.addTags(tagIds);
        const updatedPost = await req.post.reload();
        res.status(200).json({
            message: 'Etiquetas agregadas con éxito al post',
            post: updatedPost
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al agregar etiquetas al post' });
    }
};

const removeTagFromPost = async (req, res) => {
    try {
        const { tagId } = req.params;
        await req.post.removeTag(tagId);
        res.status(200).json({
            message: 'Etiqueta removida del post con éxito'
        });
    } catch (error) {
        res.status(500).json({ message: 'Error al remover la etiqueta del post' });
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
}