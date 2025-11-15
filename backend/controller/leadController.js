const db = require('../Db/db');

// Create a lead
exports.createLead = (req, res) => {
    const { name, company_name, email, status } = req.body;
    const stmt = db.prepare(
        `INSERT INTO leads (name, company_name, email, status) VALUES (?, ?, ?, ?)`
    );
    const result = stmt.run(name, company_name, email, status);
    return res.status(201).json({ 
        statusCode: 201,
        success: true,
        message: 'Lead created successfully',
        leadId: result.lastInsertRowid 
    });
};

// Get all leads
exports.getAllLeads = (req, res) => {
    const stmt = db.prepare(`SELECT * FROM leads`);
    const leads = stmt.all();
    return res.json({
        statusCode: 200,
        status: 'success',
        leads: leads || []
    });
};

// Get lead by ID
exports.getLeadById = (req, res) => {
    const { id } = req.params;
    const stmt = db.prepare(`SELECT * FROM leads WHERE id = ?`);
    const lead = stmt.get(id);
    if (!lead) {
        return res.status(404).json({
            statusCode: 404,
            status: 'error',
            message: 'Lead not found'
        });
    }
    return res.json({
        statusCode: 200,
        status: 'success',
        message: "Lead retrieved successfully",
        lead: lead
    });
};

// Get active leads
exports.getActiveLeads = (req, res) => {
    const stmt = db.prepare(`SELECT * FROM leads WHERE status = 'active'`);
    const leads = stmt.all();
    return res.json({
        statusCode: 200,
        status: 'success',
        leads: leads || []
    });
};

// Get inactive leads
exports.getInactiveLeads = (req, res) => {
    const stmt = db.prepare(`SELECT * FROM leads WHERE status = 'inactive'`);
    const leads = stmt.all();
    return res.json({
        statusCode: 200,
        status: 'success',
        leads: leads || []
    });
};

// Update lead
exports.updateLead = (req, res) => {
    const { id } = req.params;
    const { name, company_name, email, status } = req.body;

    let updates = [];
    let values = [];

    if (name !== undefined) {
        updates.push('name = ?');
        values.push(name);
    }
    if (company_name !== undefined) {
        updates.push('company_name = ?');
        values.push(company_name);
    }
    if (email !== undefined) {
        updates.push('email = ?');
        values.push(email);
    }
    if (status !== undefined) {
        updates.push('status = ?');
        values.push(status);
    }

    if (updates.length === 0) {
        return res.status(400).json({ error: 'No fields to update' });
    }

    values.push(id);
    const allParams = `UPDATE leads SET ${updates.join(', ')} WHERE id = ?`;
    const stmt = db.prepare(allParams);
    const result = stmt.run(values);

    return res.json({
        statusCode: 200,
        status: 'success',
        message: 'Lead updated successfully',
        changes: result.changes
    });
};

// Delete lead
exports.deleteLead = (req, res) => {
    const { id } = req.params;
    const stmt = db.prepare(`DELETE FROM leads WHERE id = ?`);
    stmt.run(id);
    return res.json({
        statusCode: 200,
        status: 'success',
        message: 'Lead Deleted successfully'
    });
};
