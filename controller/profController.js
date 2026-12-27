const Profile = require('../model/profModel');

function getAllProfiles(req, res) {
    res.status(200).json(Profile.getAll());
}

function getProfileById(req, res, next) {
    const profile = Profile.getById(req.profileId);
    if (!profile) {
        return next(Object.assign(new Error('Profile not found'), { status: 404 }));
    }
    res.status(200).json(profile);
}

function createProfile(req, res) {
    const profile = Profile.create(req.profileData);
    res.status(201).json(profile);
}

function updateProfile(req, res, next) {
    const profile = Profile.update(req.profileId, req.profileData);
    if (!profile) {
        return next(Object.assign(new Error('Profile not found'), { status: 404 }));
    }
    res.status(200).json(profile);
}

function deleteProfile(req, res, next) {
    const profile = Profile.remove(req.profileId);
    if (!profile) {
        return next(Object.assign(new Error('Profile not found'), { status: 404 }));
    }
    res.status(200).json({ message: 'Profile deleted successfully', profile });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
