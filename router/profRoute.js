const express = require('express');
const controller = require('../controller/profController');
const { validateProfile, validateId } = require('../middleware/profValidate');

const router = express.Router();

router.get('/', controller.getAllProfiles);
router.get('/:id', validateId, controller.getProfileById);
router.post('/', validateProfile, controller.createProfile);
router.put('/:id', validateId, validateProfile, controller.updateProfile);
router.delete('/:id', validateId, controller.deleteProfile);

module.exports = router;
