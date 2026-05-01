const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '..', 'data', 'portfolio.json');

function readPortfolioData() {
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

router.get('/', (req, res) => {
  try {
    const data = readPortfolioData();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Nem sikerült betölteni a portfólió adatokat.' });
  }
});

router.get('/projects', (req, res) => {
  try {
    const data = readPortfolioData();
    res.json(data.projects);
  } catch (error) {
    res.status(500).json({ error: 'Nem sikerült betölteni a projekteket.' });
  }
});

router.get('/projects/:id', (req, res) => {
  try {
    const data = readPortfolioData();
    const project = data.projects.find(p => p.id === parseInt(req.params.id));
    if (!project) {
      return res.status(404).json({ error: 'A projekt nem található.' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Nem sikerült betölteni a projektet.' });
  }
});

module.exports = router;
