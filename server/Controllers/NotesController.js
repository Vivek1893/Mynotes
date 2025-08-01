const express = require("express");
const dotenv = require("dotenv");
const Notes = require("../Models/Notes");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

dotenv.config();

// Ensure "files" folder exists
const uploadDirectory = path.join(__dirname, "../files");
if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

// Configure Multer to store files in "files" directory
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDirectory);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + file.originalname;
        cb(null, uniqueSuffix);
    },
});

const upload = multer({ storage: storage });

const uploadNote = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded!" });
        }

        const { title, description, tags, userId } = req.body;
        const fileName = req.file.filename; // Only the filename, e.g., "1740833199973DC_Exp_03_69_A3.pdf"

        // Then store it like:
        const newNote = new Notes({
          fileName: title,
          fileDescription: description,
          tags: tags,
          files: fileName,  // store only the filename
          uploadedBy: userId
        });
        

        await newNote.save();
        // res.status(201).json({ message: "Note uploaded successfully!", filePath });
        res.status(201).json({ message: "Note uploaded successfully!", filePath: req.file.path });

    } catch (error) {
        console.error("Upload Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getNote = async (req, res) => {
    try {
        const { title, tag } = req.query;
        const query = {};

        if (title) {
            query.fileName = { $regex: title, $options: "i" };
        }

        if (tag) {
            query.tags = { $regex: tag, $options: "i" }; // Fixed incorrect key name
        }

        const data = await Notes.find(query);
        res.status(200).json({ data });

    } catch (error) {
        console.error("Error fetching notes:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getNoteByID = async (req, res) => {
    try {
        // const userId = req.params.id;
        const userId = req.params.userId;
        console.log("Fetching notes for user:", userId);

        const notes = await Notes.find({ uploadedBy: userId });

        res.status(200).json({ data: notes });

    } catch (error) {
        console.error("Error fetching user notes:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

module.exports = { uploadNote, getNote, getNoteByID };
