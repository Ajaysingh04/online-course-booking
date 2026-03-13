import '../models/connection.js';
import url from 'url';
import BatchSchemaModel from '../models/batch.model.js';

// SAVE BATCH
export const save = async (req, res) => {
  try {
    const batchList = await BatchSchemaModel.find().sort({ _id: -1 });
    const _id = batchList.length === 0 ? 1 : batchList[0]._id + 1;

    const batchDetails = { ...req.body, "_id": _id };

    const batch = await BatchSchemaModel.create(batchDetails);

    if (batch) {
      res.status(201).json({ status: true, message: "Batch saved successfully" });
    } else {
      res.status(500).json({ status: false, message: "Batch not saved" });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server Error" });
  }
};


// FETCH ALL BATCH
export const fetch = async (req, res) => {
  try {
    const condition_obj = url.parse(req.url, true).query;

    const batchList = await BatchSchemaModel.find(condition_obj);

    if (batchList.length > 0) {
      res.status(200).json(batchList);
    } else {
      res.status(404).json({ message: "No batch found" });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server Error" });
  }
};


// FETCH SINGLE RECORD
export const fetchrecord = async (req, res) => {
  try {
    const id = Number(req.query.id);

    const batch = await BatchSchemaModel.findOne({ _id: id });

    if (batch) {
      res.status(200).json(batch);
    } else {
      res.status(404).json({ message: "Record not found" });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server Error" });
  }
};


// UPDATE BATCH
export const updateBatch = async (req, res) => {
  try {
    const batchDetails = await BatchSchemaModel.findOne(req.body.condition_obj);

    if (batchDetails) {

      const batch = await BatchSchemaModel.updateOne(
        req.body.condition_obj,
        { $set: req.body.content_obj }
      );

      if (batch) {
        res.status(200).json({ message: "Record updated successfully" });
      } else {
        res.status(500).json({ error: "Update failed" });
      }

    } else {
      res.status(404).json({ error: "Requested resource not available" });
    }

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server Error" });
  }
};