function badRequest(next, message) {
    return next(Object.assign(new Error(message), { status: 400 }));
}

function validateProfile(req, res, next) {
    const body = req.body;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return badRequest(next, 'Request body must be a JSON object');
    }

    const requiredFields = ['name', 'email', 'professionalTitle', 'biography'];

    for (const field of requiredFields) {
        if (typeof body[field] !== 'string' || body[field].trim() === '') {
            return badRequest(next, `Field "${field}" is required and must be a non-empty string`);
        }
    }

    const email = body.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return badRequest(next, 'Email must be valid');
    }

    if (body.skills !== undefined &&
        (!Array.isArray(body.skills) ||
        body.skills.some(skill => typeof skill !== 'string' || skill.trim() === ''))) {
        return badRequest(next, 'Skills must be an array of non-empty strings');
    }

    req.profileData = {
        name: body.name.trim(),
        email,
        professionalTitle: body.professionalTitle.trim(),
        biography: body.biography.trim(),
        skills: (body.skills || []).map(skill => skill.trim())
    };

    next();
}

function validateId(req, res, next) {
    const id = Number(req.params.id);
    if (!/^\d+$/.test(req.params.id) || !Number.isSafeInteger(id) || id <= 0) {
        return badRequest(next, 'Profile ID must be a positive integer');
    }

    req.profileId = id;
    next();
}

module.exports = { validateProfile, validateId };
