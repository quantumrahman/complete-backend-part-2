import express from 'express';
import noteModel from './models/note.model.js';

const app = express();

app.use(express.json());

app.post('/notes', async (req, res) => {
    const data = req.body;

    await noteModel.create({
        title: data.title,
        description: data.description,
    });

    res.status(201).json({ message: 'note create successfully.' });
});

app.get('/notes', async (req, res) => {
    const notes = await noteModel.find();

    res.status(200).json({
        message: 'note fetched successfully.',
        data: notes,
    });
});

app.patch('/notes/:id', async (req, res) => {
    const id = req.params.id;
    const data = req.body;

    await noteModel.findOneAndUpdate(
        {
            _id: id,
        },
        {
            title: data.title,
            description: data.description,
        },
    );

    res.status(200).json({ message: 'note updated successfully.' });
});

app.delete('/notes/:id', async (req, res) => {
    const id = req.params.id;

    await noteModel.findOneAndDelete({ _id: id });

    res.status(200).json({
        message: 'note delete successfully',
    });
});

export default app;
