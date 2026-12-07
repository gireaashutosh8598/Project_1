import Application from '../models/Application.js';

export async function listApplications(req, res, next) {
  try 
  {
    const filter = { user: req.userId, ...(req.query.status ? { status: req.query.status } : {}) };
    res.json(await Application.find(filter).sort({ updatedAt: -1 }));
  } 
  catch (error) 
  { 
    next(error); 
  }
}

export async function createApplication(req, res, next) {
  try { 
    res.status(201).json(await Application.create({ ...req.body, user: req.userId })); 
  }
  catch (error) { 
    next(error); 
  }
}

export async function updateApplication(req, res, next) {
  try 
  {
    const application = await Application.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.body, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.json(application);
  } 
  catch (error) 
  { 
    next(error); 
  }
}

export async function deleteApplication(req, res, next) {
  try 
  {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    res.status(204).end();
  } 
  catch (error) 
  { 
    next(error); 
  }
}

export async function addNote(req, res, next) {
  try 
  {
    if (!req.body.body?.trim()) return res.status(400).json({ message: 'A note cannot be empty.' });
    const application = await Application.findOne({ _id: req.params.id, user: req.userId });
    if (!application) return res.status(404).json({ message: 'Application not found.' });
    application.notes.push({ body: req.body.body });
    await application.save();
    res.status(201).json(application);
  } 
  catch (error) 
  { 
    next(error); 
  }
}