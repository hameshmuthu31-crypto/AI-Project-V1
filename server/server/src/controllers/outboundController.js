const db = require('../models');
const { Op } = db.Sequelize;

const buildRequestLookup = (request, items = [], exceptions = []) => {
  const origin = request.originAddr || {};
  const dest = request.destAddr || {};
  const ret = request.returnAddr || {};

  const buildAddress = (addr, prefix) => ({
    Address: {
      Country: addr.country || '',
      CountryName: addr.country_name || '',
      House: addr.house || addr.address1 || '',
      Locality: addr.locality || addr.address3 || '',
      PostalCode: addr.postal_code || '',
      Street: addr.street || addr.address2 || '',
      Town: addr.town || addr.address4 || '',
    },
    Contact: {
      Comment: addr.contact_comment || '',
      Company: addr.contact_company || '',
      EMail: addr.contact_email || '',
      Fax: addr.contact_fax || '',
      Name: addr.contact_name || '',
      Office: addr.contact_office || '',
      Phone: addr.contact_phone || '',
    },
    CustSiteId: request[`${prefix}_cust_site_id`] || '',
    CustSiteName: request[`${prefix}_cust_site_name`] || '',
    SiteId: request[`${prefix}_site_id`] || '',
    SiteIdAlt1: request[`${prefix}_site_id_alt1`] || '',
    SiteIdAlt2: request[`${prefix}_site_id_alt2`] || '',
    SiteIdAlt3: request[`${prefix}_site_id_alt3`] || '',
    SiteName: request[`${prefix}_site_name`] || '',
    SiteVendor: request[`${prefix}_site_vendor`] || '',
    SiteVendorId: request[`${prefix}_site_vendor_id`] || '',
    SiteVendorName: request[`${prefix}_site_vendor_name`] || '',
  });

  return {
    id: request.id,
    AccGroup: request.account_group || '',
    AccNr: request.account_number || '',
    AccountName: request.account_name || '',
    CarrierName: request.carrier_name || '',
    CarrierRef: request.carrier_ref || '',
    Commodity_Code: items[0]?.commodity_code || '',
    CreatedDateTime: request.created_date_time || '',
    UpdatedDateTime: request.updated_date_time || '',
    Date: request.created_date || '',
    Description: items[0]?.description || request.description || '',
    Destination: buildAddress(dest, 'dest'),
    EngineerName: request.engineer_name || '',
    EngineerNo: request.engineer_no || '',
    Exceptions: exceptions.map((ex) => ({
      Code: ex.code || '',
      EventDate: ex.event_date || '',
      EventTime: ex.event_time || '',
      ExCode: ex.ex_code || '',
      ExceptionNumber: ex.exception_number || '',
      SiteId: ex.site_id || '',
      SiteIdAlt1: ex.site_id_alt1 || '',
      SiteIdAlt2: ex.site_id_alt2 || '',
      SiteIdAlt3: ex.site_id_alt3 || '',
    })),
    InitialETA: request.initial_eta || '',
    LatestETA: request.latest_eta || '',
    Origin: buildAddress(origin, 'origin'),
    PackQty: request.pack_qty || '',
    Part: items[0]?.part_no || '',
    Part_Type: items[0]?.part_type || '',
    PickPackQty: request.pick_pack_qty || '',
    PickQty: request.pick_qty || '',
    Quantity: request.quantity || '',
    References: {
      ...Object.fromEntries(
        Array.from({ length: 50 }, (_, i) => [`OR${i + 1}`, request.references?.find((r) => r.ref_id === `OR${i + 1}`)?.ref_value || ''])
      ),
      Reference: request.reference1 || '',
      Reference2: request.reference2 || '',
      Reference3: request.reference3 || '',
    },
    ReqStatus: request.req_status || request.status || '',
    Request: {
      Code: request.request_code || request.id || '',
      Parent: request.request_parent || '',
      ReqSubType: request.req_sub_type || request.service_sub_type || '',
      ReqSubType2: request.req_sub_type2 || request.service_sub_type2 || '',
      ReqType: request.req_type || '',
    },
    RequestType: request.request_type || request.service_type || '',
    Return: buildAddress(ret, 'return'),
    SerialNumber: items[0]?.serial_no || items[0]?.serial1 || '',
    SerialNumber2: items[0]?.serial_no2 || items[0]?.serial2 || '',
    ServiceName: request.service_name || '',
    ServiceOption: request.service_option || '',
    SLATime: request.sla_time || '',
    StockItemNo: items[0]?.stock_serial_no || '',
    Time: request.time || '',
    TypeOfGoods: request.type_of_goods || '',
    Weight: request.weight || '',
    MessageId: request.message_id || '',
    ParentType: request.parent_type || '',
    ParentId: request.parent_id || '',
    RequestNr: request.request_nr || '',
    TrackingNumber: request.tracking_number || '',
    Parts: items.map((item) => ({
      CarrierItemNo: item.carrier_item_no || item.item_ref || '',
      CarrierWeight: item.carrier_weight || '',
      Commodity_Code: item.commodity_code || '',
      CustomerBarcode: item.customer_barcode || item.cust_barcode || '',
      Description: item.description || '',
      Dimensions: {
        MaxHeight: item.max_height || item.height || '',
        MaxLength: item.max_length || item.length || '',
        MaxWidth: item.max_width || item.width || '',
      },
      PackQty: item.pack_qty || '',
      ParcelNo: item.parcel_no || item.item_no || '',
      PartNo: item.part_no || item.part_nr || '',
      PickPackQty: item.pick_pack_qty || '',
      PickQty: item.pick_qty || '',
      Reference1: item.ref1 || '',
      Reference2: item.ref2 || '',
      SerialNumber: item.serial_no || item.serial1 || '',
      SerialNumber2: item.serial_no2 || item.serial2 || '',
      StockSerialNo: item.stock_serial_no || '',
      TrackingNo: item.tracking_no || '',
      Weight: item.weight || item.weight_value || '',
    })),
  };
};

async function resolveParentData(plain) {
  let originAddr = {}, destAddr = {}, returnAddr = {};
  let items = [];
  let carrierName = '', carrierRef = '', weight = '', description = '';
  let engineerName = '', engineerNo = '';
  let slaTime = '';
  let quantity = null;

  if (plain.parent_type === 'Consignment' && plain.parent_id) {
    const con = await db.Consignment.findByPk(plain.parent_id, {
      include: [
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.ConsignmentItem, as: 'items' },
      ],
    });
    if (con) {
      const c = con.get({ plain: true });
      originAddr = c.origin || {};
      destAddr = c.destination || {};
      carrierName = c.carrier_name || '';
      weight = c.weight_value || '';
      description = c.description || '';
      items = (c.items || []).map((it) => ({
        part_no: it.part_nr, description: '', item_no: it.item_no,
        customer_barcode: it.customer_barcode, weight_value: it.weight_value,
        serial1: '', serial2: '',
      }));
    }
  } else if (plain.parent_type === 'Job' && plain.parent_id) {
    const job = await db.Job.findByPk(plain.parent_id, {
      include: [
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.JobPickItem, as: 'pickItems' },
      ],
    });
    if (job) {
      const j = job.get({ plain: true });
      originAddr = j.origin || {};
      destAddr = j.destination || {};
      description = j.job_instructions || j.description || '';
      slaTime = j.sla_delivery || j.sla_job || '';
      items = (j.pickItems || []).map((it) => ({
        part_no: it.part_nr, part_type: it.stock_type, description: '',
        serial1: it.serial1, serial2: it.serial2,
        item_no: it.id, pack_qty: it.qty,
      }));
      if (j.engineer_id) {
        const eng = await db.Engineer.findByPk(j.engineer_id).catch(() => null);
        if (eng) { engineerName = eng.name; engineerNo = eng.id_code1; }
      }
    }
  } else if (plain.parent_type === 'Pick' && plain.parent_id) {
    const pick = await db.Pick.findByPk(plain.parent_id, {
      include: [
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.PickItem, as: 'items' },
      ],
    });
    if (pick) {
      const p = pick.get({ plain: true });
      originAddr = p.origin || {};
      destAddr = p.destination || {};
      carrierName = p.carrier_name || '';
      carrierRef = p.carrier_reference || '';
      items = (p.items || []).map((it) => ({
        part_no: it.part_nr, description: '', item_no: it.item_no,
        serial1: it.serial1, serial2: it.serial2, pack_qty: it.qty,
      }));
    }
  } else if (plain.parent_type === 'StockItem' && plain.parent_id) {
    const stock = await db.StockItem.findByPk(plain.parent_id);
    if (stock) {
      const s = stock.get({ plain: true });
      description = s.description || '';
      destAddr = { address_code: s.destination_site_id || '' };
      quantity = s.qty || 0;
      items = [{
        part_no: s.part_nr, description: s.description, pack_qty: s.pack_qty,
        serial1: s.serial1, serial2: s.serial2, serial_no: s.serial1,
        serial_no2: s.serial2, stock_serial_no: s.stock_item_no,
      }];
    }
  } else if (plain.parent_type === 'Return' && plain.parent_id) {
    const ret = await db.Return.findByPk(plain.parent_id, {
      include: [
        { model: db.Address, as: 'origin' },
        { model: db.Address, as: 'destination' },
        { model: db.ReturnItem, as: 'items' },
      ],
    });
    if (ret) {
      const r = ret.get({ plain: true });
      originAddr = r.origin || {};
      destAddr = r.destination || {};
      description = r.job_instructions || '';
      slaTime = r.sla_target_time || '';
      items = (r.items || []).map((it) => ({
        part_no: it.part_nr, description: it.description,
        customer_barcode: it.customer_barcode, serial1: it.serial1, serial2: it.serial2,
      }));
    }
  }

  const exList = await db.Exception.findAll({
    where: { request_nr: plain.id }, order: [['id', 'DESC']], limit: 50,
  });
  const exceptions = exList.map((e) => {
    const ex = e.get({ plain: true });
    return {
      code: ex.code, event_date: ex.time, event_time: ex.time,
      ex_code: ex.code, exception_number: ex.exception_nr,
      site_id: ex.site_id, site_id_alt1: ex.site_id_alt1,
      site_id_alt2: ex.site_id_alt2, site_id_alt3: ex.site_id_alt3,
    };
  });

  const createdAt = plain.created_at || plain.createdAt || '';
  const updatedAt = plain.updated_at || plain.updatedAt || '';

  return buildRequestLookup({
    ...plain,
    account_number: plain.Account?.account_number || '',
    account_group: plain.Account?.account_group || '',
    account_name: plain.Account?.name || '',
    carrier_name: carrierName,
    carrier_ref: carrierRef,
    description,
    created_date_time: createdAt,
    updated_date_time: updatedAt,
    created_date: createdAt ? new Date(createdAt).toISOString().split('T')[0] : '',
    time: createdAt ? new Date(createdAt).toISOString().split('T')[1]?.substring(0, 5) : '',
    req_status: plain.status,
    request_code: plain.id,
    request_type: plain.service_type,
    req_sub_type: plain.service_sub_type,
    req_sub_type2: plain.service_sub_type2,
    reference1: plain.references?.find((r) => r.ref_id === 'Ref1')?.ref_value || '',
    reference2: plain.references?.find((r) => r.ref_id === 'Ref2')?.ref_value || '',
    reference3: plain.references?.find((r) => r.ref_id === 'Ref3')?.ref_value || '',
    references: plain.references || [],
    origin_site_id: originAddr.address_code || '',
    dest_site_id: destAddr.address_code || '',
    engineer_name: engineerName,
    engineer_no: engineerNo,
    quantity: quantity !== null ? quantity : items.length,
    weight,
    sla_time: slaTime,
    originAddr,
    destAddr,
    returnAddr,
  }, items, exceptions);
}

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, account_id, status, service_type, from_date, to_date, from_time, to_time, updated_from, updated_to, last_mins } = req.query;
    const where = {};
    if (search) where[Op.or] = [
      { service_name: { [Op.iLike]: `%${search}%` } },
      { message_id: { [Op.iLike]: `%${search}%` } },
      db.Sequelize.where(db.Sequelize.cast(db.Sequelize.col('Request.id'), 'TEXT'), { [Op.iLike]: `%${search}%` }),
    ];
    if (account_id) where.account_id = account_id;
    if (status) where.status = status;
    if (service_type) where.service_type = service_type;
    if (last_mins) {
      const mins = parseInt(last_mins);
      where.created_at = { [Op.gte]: new Date(Date.now() - mins * 60 * 1000) };
    } else if (from_date || to_date || from_time || to_time) {
      where.created_at = {};
      if (from_date && from_time) where.created_at[Op.gte] = new Date(`${from_date}T${from_time}`);
      else if (from_date) where.created_at[Op.gte] = new Date(`${from_date}T00:00:00`);
      if (to_date && to_time) where.created_at[Op.lte] = new Date(`${to_date}T${to_time}`);
      else if (to_date) where.created_at[Op.lte] = new Date(`${to_date}T23:59:59`);
    }
    if (updated_from || updated_to) {
      where.updated_at = {};
      if (updated_from) where.updated_at[Op.gte] = new Date(updated_from);
      if (updated_to) where.updated_at[Op.lte] = new Date(updated_to);
    }

    const { rows, count } = await db.Request.findAndCountAll({
      where, limit: parseInt(limit), offset: (parseInt(page) - 1) * parseInt(limit),
      order: [['id', 'DESC']],
      include: [
        { model: db.Account, attributes: ['id', 'account_number', 'account_group', 'name'] },
        { model: db.StatusChange, as: 'statusChanges', limit: 1, order: [['id', 'DESC']] },
        { model: db.Reference, as: 'references' },
      ],
    });

    const data = await Promise.all(rows.map((r) => resolveParentData(r.get({ plain: true }))));

    res.json({ data, total: count, page: parseInt(page), totalPages: Math.ceil(count / parseInt(limit)) });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const request = await db.Request.findByPk(req.params.id, {
      include: [
        { model: db.Account },
        { model: db.StatusChange, as: 'statusChanges', order: [['id', 'DESC']] },
        { model: db.Reference, as: 'references' },
      ],
    });
    if (!request) return res.status(404).json({ error: 'Request not found' });

    const lookup = await resolveParentData(request.get({ plain: true }));
    res.json(lookup);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const request = await db.Request.findByPk(req.params.id);
    if (!request) return res.status(404).json({ error: 'Request not found' });

    const {
      ReqStatus, status,
      ServiceName, service_name,
      References, references,
      Destination, destination,
      Origin, origin,
      Return: returnData,
      ...rest
    } = req.body;

    const updateFields = {};
    const newStatus = ReqStatus || status;
    if (newStatus) updateFields.status = newStatus;
    if (ServiceName || service_name) updateFields.service_name = ServiceName || service_name;
    if (rest.service_type) updateFields.service_type = rest.service_type;
    if (rest.service_sub_type) updateFields.service_sub_type = rest.service_sub_type;
    if (rest.service_sub_type2) updateFields.service_sub_type2 = rest.service_sub_type2;
    if (rest.tracking_number) updateFields.tracking_number = rest.tracking_number;

    const t = await db.sequelize.transaction();
    try {
      await request.update(updateFields, { transaction: t });

      if (newStatus) {
        await db.StatusChange.create({
          request_id: request.id,
          status: newStatus,
          status_time: new Date(),
          comment: rest.comment || rest.Comment || '',
          signatory: rest.signatory || rest.Signatory || '',
          engineer_id_code1: rest.engineer_id_code1 || rest.EngineerNo || '',
          site_id: rest.site_id || '',
          carrier_name: rest.carrier_name || rest.CarrierName || '',
          carrier_reference: rest.carrier_ref || rest.CarrierRef || '',
        }, { transaction: t });
      }

      if (References || references) {
        const refs = References || references;
        if (refs.Reference !== undefined) await upsertReference(t, request.id, 'Ref1', refs.Reference);
        if (refs.Reference2 !== undefined) await upsertReference(t, request.id, 'Ref2', refs.Reference2);
        if (refs.Reference3 !== undefined) await upsertReference(t, request.id, 'Ref3', refs.Reference3);
        for (let i = 1; i <= 50; i++) {
          const key = `OR${i}`;
          if (refs[key] !== undefined) await upsertReference(t, request.id, key, refs[key]);
        }
      }

      if (Destination || destination) await updateParentAddress(t, request, 'destination', Destination || destination);
      if (Origin || origin) await updateParentAddress(t, request, 'origin', Origin || origin);

      await t.commit();

      const updated = await db.Request.findByPk(request.id, {
        include: [
          { model: db.Account },
          { model: db.StatusChange, as: 'statusChanges', order: [['id', 'DESC']] },
          { model: db.Reference, as: 'references' },
        ],
      });
      const lookup = await resolveParentData(updated.get({ plain: true }));
      res.json(lookup);
    } catch (err) {
      await t.rollback();
      throw err;
    }
  } catch (err) { next(err); }
};

async function upsertReference(t, requestId, refId, refValue) {
  const existing = await db.Reference.findOne({
    where: { referenceable_type: 'Request', referenceable_id: requestId, ref_id: refId },
  });
  if (existing) {
    if (refValue) await existing.update({ ref_value: refValue }, { transaction: t });
    else await existing.destroy({ transaction: t });
  } else if (refValue) {
    await db.Reference.create({
      ref_id: refId, ref_value: refValue,
      referenceable_type: 'Request', referenceable_id: requestId,
    }, { transaction: t });
  }
}

async function updateParentAddress(t, request, type, addrData) {
  const plain = request.get({ plain: true });
  if (!plain.parent_type || !plain.parent_id) return;

  const fk = type === 'origin' ? 'origin_id' : 'destination_id';
  const Model = db[plain.parent_type];
  if (!Model) return;

  const parent = await Model.findByPk(plain.parent_id);
  if (!parent) return;

  const addressFields = {};
  const addr = addrData.Address || addrData;
  if (addr.House || addr.address1) addressFields.address1 = addr.House || addr.address1;
  if (addr.Street || addr.address2) addressFields.address2 = addr.Street || addr.address2;
  if (addr.Locality || addr.address3) addressFields.address3 = addr.Locality || addr.address3;
  if (addr.Town || addr.address4) addressFields.address4 = addr.Town || addr.address4;
  if (addr.Country || addr.country) addressFields.country = addr.Country || addr.country;
  if (addr.PostalCode || addr.postal_code) addressFields.postal_code = addr.PostalCode || addr.postal_code;

  const contact = addrData.Contact || {};
  if (contact.Name || contact.contact_name) addressFields.contact_name = contact.Name || contact.contact_name;
  if (contact.Company || contact.contact_company) addressFields.contact_company = contact.Company || contact.contact_company;
  if (contact.Phone || contact.contact_phone) addressFields.contact_phone = contact.Phone || contact.contact_phone;
  if (contact.EMail || contact.contact_email) addressFields.contact_email = contact.EMail || contact.contact_email;
  if (contact.Fax || contact.contact_fax) addressFields.contact_fax = contact.Fax || contact.contact_fax;
  if (contact.Office || contact.contact_office) addressFields.contact_office = contact.Office || contact.contact_office;

  if (addrData.address_type) addressFields.address_type = addrData.address_type;
  if (addrData.address_code || addrData.SiteId) addressFields.address_code = addrData.address_code || addrData.SiteId;

  if (Object.keys(addressFields).length === 0) return;

  if (parent[fk]) {
    const address = await db.Address.findByPk(parent[fk]);
    if (address) await address.update(addressFields, { transaction: t });
  } else {
    const address = await db.Address.create(addressFields, { transaction: t });
    await parent.update({ [fk]: address.id }, { transaction: t });
  }
}
