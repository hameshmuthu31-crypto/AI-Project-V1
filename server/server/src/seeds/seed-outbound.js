require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const db = require('../models');

async function seed() {
  try {
    await db.sequelize.authenticate();
    console.log('Connected');

    const accounts = await db.Account.findAll();
    const accMap = {};
    accounts.forEach((a) => { accMap[a.account_number] = a.id; });

    // ── Rich Consignments with full addresses ──
    const origins = await db.Address.bulkCreate([
      { address_type: 'SiteId', address_code: '100', address1: 'Main Warehouse', address2: 'Industrial Estate', address3: 'Edward Street', address4: 'Redditch', country: 'GB', postal_code: 'B97 6HA', contact_name: 'Dispatch Team', contact_company: 'OrionWT', contact_phone: '01527500100' },
      { address_type: 'SiteId', address_code: '201', address1: 'York FSL', address2: 'Distribution Centre', address3: 'Clifton Moor Gate', address4: 'York', country: 'GB', postal_code: 'YO30 4XL', contact_name: 'York Ops', contact_phone: '01904500201' },
      { address_type: 'SiteId', address_code: '400', address1: 'South Hub', address2: 'Reading Business Park', address3: 'Basingstoke Road', address4: 'Reading', country: 'GB', postal_code: 'RG2 0NH', contact_name: 'South Dispatch' },
      { address_type: 'SiteId', address_code: '500', address1: 'Leeds DC', address2: 'Enterprise Zone', address3: 'Hunslet Road', address4: 'Leeds', country: 'GB', postal_code: 'LS10 1JQ', contact_name: 'Leeds Team' },
      { address_type: 'SiteId', address_code: '102', address1: 'Tech Workshop', address2: 'Solihull Tech Park', address3: 'Lode Lane', address4: 'Solihull', country: 'GB', postal_code: 'B91 3QJ', contact_name: 'Workshop Reception' },
    ]);

    const destinations = await db.Address.bulkCreate([
      { address_type: 'Full', address1: 'Barclays HQ', address2: '1 Churchill Place', address3: 'Canary Wharf', address4: 'London', country: 'GB', postal_code: 'E14 5HP', contact_name: 'IT Dept - Floor 3', contact_company: 'Barclays PLC', contact_phone: '02071161000', contact_email: 'it.receiving@barclays.com', contact_comment: 'Goods entrance on South side' },
      { address_type: 'Full', address1: 'Manchester Royal Infirmary', address2: 'Oxford Road', address3: 'Manchester', address4: 'Greater Manchester', country: 'GB', postal_code: 'M13 9WL', contact_name: 'Dr Sarah Chen', contact_company: 'MRI IT Services', contact_phone: '01onal276000' },
      { address_type: 'Full', address1: 'BMW Plant Oxford', address2: 'Garsington Road', address3: 'Cowley', address4: 'Oxford', country: 'GB', postal_code: 'OX4 6NL', contact_name: 'Line Manager Bay 7', contact_company: 'BMW Group UK', contact_phone: '01865400100' },
      { address_type: 'Full', address1: 'Amazon FC - BHX4', address2: 'Lyons Park', address3: 'Coventry Road', address4: 'Birmingham', country: 'GB', postal_code: 'B25 8YG', contact_name: 'Inbound Dock', contact_company: 'Amazon UK', contact_phone: '08002791234', contact_email: 'bhx4-receiving@amazon.co.uk' },
      { address_type: 'CustSiteId', address_code: 'VODAFONE-HQ', address1: 'Vodafone House', address2: 'The Connection', address3: 'Newbury', address4: 'Berkshire', country: 'GB', postal_code: 'RG14 2FN', contact_name: 'Network Ops', contact_company: 'Vodafone UK', contact_phone: '01635330000' },
      { address_type: 'Full', address1: 'Royal Mail Sorting Office', address2: 'Mount Pleasant', address3: 'Clerkenwell', address4: 'London', country: 'GB', postal_code: 'EC1A 1BB', contact_name: 'Parcels Supervisor', contact_company: 'Royal Mail', contact_phone: '02072392922' },
      { address_type: 'Full', address1: 'Edinburgh Data Centre', address2: '10 Lochside Place', address3: 'Edinburgh Park', address4: 'Edinburgh', country: 'GB', postal_code: 'EH12 9RG', contact_name: 'DC Operations', contact_company: 'NTT Europe', contact_phone: '01314567890', contact_email: 'ops.edi@ntt.com' },
      { address_type: 'CustSiteId', address_code: 'BT-TOWER', address1: 'BT Tower', address2: '60 Cleveland Street', address3: 'Fitzrovia', address4: 'London', country: 'GB', postal_code: 'W1T 4JZ', contact_name: 'Engineering Floor 14', contact_company: 'BT Group', contact_phone: '02073561234' },
      { address_type: 'Full', address1: 'Tesco Extra', address2: 'Whitefield Road', address3: 'Bury', address4: 'Greater Manchester', country: 'GB', postal_code: 'M45 8SN', contact_name: 'Store IT Manager', contact_company: 'Tesco Stores Ltd' },
      { address_type: 'Full', address1: 'BAE Systems', address2: 'Samlesbury Aerodrome', address3: 'Myerscough Road', address4: 'Preston', country: 'GB', postal_code: 'PR5 0UZ', contact_name: 'Security Gate - Pass Required', contact_company: 'BAE Systems PLC', contact_phone: '01onal254000', contact_comment: 'Pre-book visit 48hrs ahead' },
    ]);

    const returnAddrs = await db.Address.bulkCreate([
      { address_type: 'SiteId', address_code: '100', address1: 'Returns Warehouse', address2: 'Industrial Estate', address3: 'Edward Street', address4: 'Redditch', country: 'GB', postal_code: 'B97 6HA' },
      { address_type: 'SiteId', address_code: '102', address1: 'Repair Centre', address2: 'Solihull Tech Park', address4: 'Solihull', country: 'GB', postal_code: 'B91 3QJ' },
    ]);

    const conData = [
      { accNr: '513', msgId: 'OUT-CON-001', svc: 'CONNextDay', carrier: 'DHL', desc: 'Server rack equipment', qty: 3, weight: 45.0, status: 'COMP', origin: 0, dest: 0 },
      { accNr: '513', msgId: 'OUT-CON-002', svc: 'CONSameDay', carrier: 'FedEx', desc: 'Emergency camera replacement', qty: 1, weight: 2.3, status: 'OUT', origin: 0, dest: 1 },
      { accNr: 'T1001', msgId: 'OUT-CON-003', svc: 'CONNextDay', carrier: 'DPD', desc: 'Laptop deployment batch', qty: 5, weight: 7.5, status: 'RDY', origin: 1, dest: 2 },
      { accNr: 'DEL0012', msgId: 'OUT-CON-004', svc: 'CONNextDay', carrier: 'DHL', desc: 'Network infrastructure kit', qty: 2, weight: 12.0, status: 'ACK', origin: 3, dest: 3 },
      { accNr: 'T1001', msgId: 'OUT-CON-005', svc: 'CONSameDay', carrier: 'TNT', desc: 'Hard drive replacements', qty: 4, weight: 1.2, status: 'REQ', origin: 0, dest: 4 },
      { accNr: '513', msgId: 'OUT-CON-006', svc: 'CONNextDay', carrier: 'Parcelforce', desc: 'Battery pack shipment', qty: 10, weight: 4.0, status: 'COMP', origin: 2, dest: 5 },
      { accNr: 'XX01234', msgId: 'OUT-CON-007', svc: 'PUDOEng', carrier: 'DHL', desc: 'Telecom modules for engineer', qty: 2, weight: 2.2, status: 'RDY', origin: 0, dest: 6 },
      { accNr: 'ESP0012', msgId: 'OUT-CON-008', svc: 'CONNextDay', carrier: 'FedEx', desc: 'Display panels for install', qty: 3, weight: 16.5, status: 'OUT', origin: 3, dest: 7 },
      { accNr: 'DEL0012', msgId: 'OUT-CON-009', svc: 'CONSameDay', carrier: 'DPD', desc: 'Switch replacement urgent', qty: 1, weight: 4.2, status: 'ACK', origin: 0, dest: 8 },
      { accNr: '513', msgId: 'OUT-CON-010', svc: 'CONNextDay', carrier: 'DHL', desc: 'Classified equipment delivery', qty: 2, weight: 8.0, status: 'REQ', origin: 4, dest: 9 },
    ];

    const itemsMap = {
      'OUT-CON-001': [{ item_no: 1, customer_barcode: 'SRV-RACK-001', part_nr: 'BR45', weight_value: 15 }, { item_no: 2, customer_barcode: 'SRV-RACK-002', part_nr: 'CA50', weight_value: 15 }, { item_no: 3, customer_barcode: 'SRV-RACK-003', part_nr: 'NET51', weight_value: 15 }],
      'OUT-CON-002': [{ item_no: 1, customer_barcode: 'CAM-EMRG-001', part_nr: 'CC1001', weight_value: 2.3 }],
      'OUT-CON-003': [{ item_no: 1, customer_barcode: 'LT-BATCH-001', part_nr: '11003', weight_value: 1.5 }, { item_no: 2, customer_barcode: 'LT-BATCH-002', part_nr: '11003', weight_value: 1.5 }, { item_no: 3, customer_barcode: 'LT-BATCH-003', part_nr: '11003', weight_value: 1.5 }, { item_no: 4, customer_barcode: 'LT-BATCH-004', part_nr: '14007', weight_value: 0.3 }, { item_no: 5, customer_barcode: 'LT-BATCH-005', part_nr: '14007', weight_value: 0.3 }],
      'OUT-CON-004': [{ item_no: 1, customer_barcode: 'NSW-NET-001', part_nr: '0104000021', weight_value: 4.2 }, { item_no: 2, customer_barcode: 'NSW-NET-002', part_nr: 'CA50', weight_value: 0.5 }],
      'OUT-CON-005': [{ item_no: 1, customer_barcode: 'HD-REP-001', part_nr: '14007', weight_value: 0.3 }, { item_no: 2, customer_barcode: 'HD-REP-002', part_nr: '14007', weight_value: 0.3 }, { item_no: 3, customer_barcode: 'HD-REP-003', part_nr: '14007', weight_value: 0.3 }, { item_no: 4, customer_barcode: 'HD-REP-004', part_nr: '14007', weight_value: 0.3 }],
      'OUT-CON-006': [{ item_no: 1, customer_barcode: 'BAT-SHIP-001', part_nr: 'BL25', weight_value: 0.4 }],
      'OUT-CON-007': [{ item_no: 1, customer_barcode: 'TEL-ENG-001', part_nr: 'TS45-67234', weight_value: 1.1 }, { item_no: 2, customer_barcode: 'TEL-ENG-002', part_nr: 'TS45-67234', weight_value: 1.1 }],
      'OUT-CON-008': [{ item_no: 1, customer_barcode: 'DSP-INS-001', part_nr: '12001', weight_value: 5.5 }, { item_no: 2, customer_barcode: 'DSP-INS-002', part_nr: '12001', weight_value: 5.5 }, { item_no: 3, customer_barcode: 'DSP-INS-003', part_nr: '12001', weight_value: 5.5 }],
      'OUT-CON-009': [{ item_no: 1, customer_barcode: 'NSW-URG-001', part_nr: '0104000021', weight_value: 4.2 }],
      'OUT-CON-010': [{ item_no: 1, customer_barcode: 'CLASS-001', part_nr: 'CC1002', weight_value: 1.8 }, { item_no: 2, customer_barcode: 'CLASS-002', part_nr: 'CC1003', weight_value: 0.8 }],
    };

    const requests = [];

    for (const cd of conData) {
      const con = await db.Consignment.create({
        account_id: accMap[cd.accNr], message_id: cd.msgId,
        creation_time: new Date(Date.now() - Math.random() * 30 * 86400000),
        origin_id: origins[cd.origin].id, destination_id: destinations[cd.dest].id,
        service_name: cd.svc, service_type: cd.svc.startsWith('PUDO') ? 'PUDO' : 'CON',
        carrier_name: cd.carrier, description: cd.desc, qty: cd.qty,
        weight_unit: 'KG', weight_value: cd.weight, status: cd.status,
      });

      const cItems = itemsMap[cd.msgId] || [];
      if (cItems.length) {
        await db.ConsignmentItem.bulkCreate(cItems.map((i) => ({ ...i, consignment_id: con.id, weight_unit: 'KG' })));
      }

      const req = await db.Request.create({
        account_id: accMap[cd.accNr], request_nr: 1000 + requests.length,
        service_name: cd.svc, service_type: cd.svc.startsWith('PUDO') ? 'PUDO' : 'CON',
        status: cd.status, message_id: cd.msgId,
        parent_type: 'Consignment', parent_id: con.id,
        tracking_number: `TRK-${cd.carrier.toUpperCase()}-${String(requests.length + 1).padStart(4, '0')}`,
      });
      requests.push(req);

      await db.Reference.bulkCreate([
        { ref_id: 'Ref1', ref_value: cItems[0]?.customer_barcode || cd.msgId, referenceable_type: 'Request', referenceable_id: req.id },
        { ref_id: 'Ref2', ref_value: `PO-${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`, referenceable_type: 'Request', referenceable_id: req.id },
      ]);

      const statuses = [];
      if (['REQ', 'ACK', 'RDY', 'OUT', 'COMP'].includes(cd.status)) statuses.push('REQ');
      if (['ACK', 'RDY', 'OUT', 'COMP'].includes(cd.status)) statuses.push('ACK');
      if (['RDY', 'OUT', 'COMP'].includes(cd.status)) statuses.push('RDY');
      if (['OUT', 'COMP'].includes(cd.status)) statuses.push('OUT');
      if (cd.status === 'COMP') statuses.push('COMP');

      let t = new Date(con.creation_time);
      for (const s of statuses) {
        t = new Date(t.getTime() + (2 + Math.random() * 10) * 3600000);
        await db.StatusChange.create({
          request_id: req.id, status: s, status_time: t,
          comment: { REQ: 'Request created', ACK: `Collected by ${cd.carrier}`, RDY: 'Arrived at depot', OUT: 'Out for delivery', COMP: 'Delivered successfully' }[s],
          carrier_name: ['ACK', 'OUT'].includes(s) ? cd.carrier : '',
          carrier_reference: ['ACK', 'OUT'].includes(s) ? `TRK-${cd.carrier.toUpperCase()}-${String(requests.length).padStart(4, '0')}` : '',
          signatory: s === 'COMP' ? destinations[cd.dest].contact_name : '',
          site_id: ['RDY', 'COMP'].includes(s) ? origins[cd.origin].address_code : '',
        });
      }
    }

    console.log(`✓ 10 Consignments with items, ${requests.length} Requests, References, Status History`);

    // ── Job-based outbound requests ──
    const engineers = await db.Engineer.findAll();
    const engMap = {};
    engineers.forEach((e) => { engMap[e.id_code1] = e.id; });

    const jobData = [
      { accNr: 'T1001', callNr: 'CALL-OUT-001', jobNr: 'JOB-OUT-001-A', instr: 'Replace failed display at reception', engCode: 'T1001-Eng2', svc: 'JOBInstallUsed', sub: 'Install', sub2: 'Used', parts: [{ pn: '12001', qty: 1 }], status: 'COMP', dest: 1 },
      { accNr: 'T1001', callNr: 'CALL-OUT-002', jobNr: 'JOB-OUT-002-A', instr: 'Swap faulty hard drive in server', engCode: 'ENG-PRIVA-D', svc: 'JOBExchFail', sub: 'Exch', sub2: 'Fail', parts: [{ pn: '14007', qty: 1, s1: 'SN-HD-SWAP-01' }], status: 'RDY', dest: 6 },
      { accNr: 'XX01234', callNr: 'CALL-OUT-003', jobNr: 'JOB-OUT-003-A', instr: 'Install new telecom module and test', engCode: '8245', svc: 'JOBInstallUsed', sub: 'Install', sub2: 'Good', parts: [{ pn: 'TS45-67234', qty: 2 }], status: 'ACK', dest: 7 },
      { accNr: 'DEL0012', callNr: 'CALL-OUT-004', jobNr: 'JOB-OUT-004-A', instr: 'Collect failed switch for warranty return', engCode: 'DEL-ENG-01', svc: 'JOBCollectRTS', sub: 'Collect', parts: [{ pn: '0104000021', qty: 1 }], status: 'REQ', dest: 8 },
      { accNr: '513', callNr: 'CALL-OUT-005', jobNr: 'JOB-OUT-005-A', instr: 'Install camera system in lobby', engCode: 'CONENG13', svc: 'JOBInstallUsed', sub: 'Install', sub2: 'Used', parts: [{ pn: 'CC1001', qty: 1, s1: 'SN-CAM-LOBBY' }, { pn: 'CA50', qty: 2 }], status: 'OUT', dest: 9 },
    ];

    for (const jd of jobData) {
      const job = await db.Job.create({
        account_id: accMap[jd.accNr], message_id: `MSG-${jd.jobNr}`,
        creation_time: new Date(Date.now() - Math.random() * 20 * 86400000),
        call_nr: jd.callNr, job_nr: jd.jobNr, job_instructions: jd.instr,
        delivery_instructions: 'Call engineer before arrival',
        collection_priority: 'NEXTDAY', service_name: jd.svc, service_type: 'JOB',
        service_sub_type: jd.sub, service_sub_type2: jd.sub2 || '',
        engineer_id: engMap[jd.engCode], destination_id: destinations[jd.dest].id,
        origin_id: origins[0].id, status: jd.status,
        sla_delivery: new Date(Date.now() + 86400000),
        sla_job: new Date(Date.now() + 2 * 86400000),
      });

      await db.JobPickItem.bulkCreate(jd.parts.map((p) => ({
        job_id: job.id, part_nr: p.pn, qty: p.qty, serial1: p.s1 || null,
      })));

      const req = await db.Request.create({
        account_id: accMap[jd.accNr], request_nr: 2000 + requests.length,
        service_name: jd.svc, service_type: 'JOB',
        service_sub_type: jd.sub, service_sub_type2: jd.sub2 || '',
        status: jd.status, message_id: `MSG-${jd.jobNr}`,
        parent_type: 'Job', parent_id: job.id,
      });
      requests.push(req);

      await db.Reference.bulkCreate([
        { ref_id: 'Ref1', ref_value: jd.jobNr, referenceable_type: 'Request', referenceable_id: req.id },
        { ref_id: 'Ref2', ref_value: jd.callNr, referenceable_type: 'Request', referenceable_id: req.id },
      ]);

      await db.StatusChange.create({
        request_id: req.id, status: jd.status, status_time: new Date(),
        comment: `Job ${jd.status}`, engineer_id_code1: jd.engCode,
      });
    }
    console.log('✓ 5 Jobs with outbound requests');

    // ── Pick-based outbound ──
    const pickData = [
      { accNr: '513', origin: 0, svc: 'PICKSamedayOOH', parts: [{ pn: 'CC1002', qty: 1, s1: 'SN-4K-PICK-01' }], status: 'RDY', priority: 'OOH' },
      { accNr: 'T1001', origin: 1, svc: 'PICKIntersite', parts: [{ pn: '14007', qty: 5 }, { pn: '12001', qty: 2 }], status: 'ACK', priority: 'BATCH' },
      { accNr: '513', origin: 0, svc: 'PICKEng', parts: [{ pn: 'BL25', qty: 20 }], status: 'COMP', priority: 'IMMEDIATE' },
    ];

    for (const pd of pickData) {
      const pick = await db.Pick.create({
        account_id: accMap[pd.accNr], message_id: `MSG-PICK-${requests.length}`,
        creation_time: new Date(Date.now() - Math.random() * 15 * 86400000),
        origin_id: origins[pd.origin].id, service_name: pd.svc, service_type: 'PICK',
        service_priority: pd.priority, stock_status: 'STOCK', status: pd.status,
      });

      await db.PickItem.bulkCreate(pd.parts.map((p, i) => ({
        pick_id: pick.id, part_nr: p.pn, qty: p.qty, serial1: p.s1 || null, item_no: i + 1,
      })));

      const req = await db.Request.create({
        account_id: accMap[pd.accNr], request_nr: 3000 + requests.length,
        service_name: pd.svc, service_type: 'PICK',
        status: pd.status, message_id: `MSG-PICK-${requests.length}`,
        parent_type: 'Pick', parent_id: pick.id,
      });
      requests.push(req);
    }
    console.log('✓ 3 Picks with outbound requests');

    // ── Stock replenishment outbound ──
    for (let i = 0; i < 3; i++) {
      const st = await db.StockItem.create({
        account_id: accMap['513'], part_nr: ['CC1001', 'CC1002', 'BL25'][i],
        description: ['Camera HD Pro', 'Camera Ultra 4K', 'Battery Li-Ion 25Wh'][i],
        qty: [2, 1, 10][i], pack_qty: 1,
        serial1: `REPL-SN-${i + 1}`, service_name: 'REPLENstock',
        site_id: '100', stock_status: 'STOCK', message_id: `MSG-REPL-${i}`,
      });

      const req = await db.Request.create({
        account_id: accMap['513'], request_nr: 4000 + i,
        service_name: 'REPLENstock', service_type: 'REPL',
        status: 'COMP', message_id: `MSG-REPL-${i}`,
        parent_type: 'StockItem', parent_id: st.id,
      });
      requests.push(req);
    }
    console.log('✓ 3 Stock replenishment outbound requests');

    // ── Return outbound ──
    for (let i = 0; i < 2; i++) {
      const ret = await db.Return.create({
        account_id: accMap[['T1001', 'DEL0012'][i]],
        message_id: `MSG-RTN-${i}`,
        creation_time: new Date(Date.now() - Math.random() * 10 * 86400000),
        origin_id: destinations[i + 3].id, destination_id: returnAddrs[i].id,
        call_nr: `RTN-CALL-${i}`, job_nr: `RTN-JOB-${i}`,
        job_instructions: ['Return faulty drives for data recovery', 'Return switch for warranty claim'][i],
        service_name: 'CONReturn', status: ['RDY', 'REQ'][i],
      });

      await db.ReturnItem.create({
        return_id: ret.id, part_nr: ['14007', '0104000021'][i],
        return_type: 'RTRN', return_ex: 'R10',
        return_ex_comment: ['Drive failure', 'Warranty claim'][i],
        serial1: `RTN-SN-${i + 1}`, service_name: 'CONReturn',
      });

      const req = await db.Request.create({
        account_id: accMap[['T1001', 'DEL0012'][i]], request_nr: 5000 + i,
        service_name: 'CONReturn', service_type: 'RTRN',
        status: ['RDY', 'REQ'][i], message_id: `MSG-RTN-${i}`,
        parent_type: 'Return', parent_id: ret.id,
      });
      requests.push(req);
    }
    console.log('✓ 2 Return outbound requests');

    console.log(`\n✅ Outbound seed complete! ${requests.length} new outbound requests created.`);
    console.log('   10 CON, 5 JOB, 3 PICK, 3 REPL, 2 RTRN');
    console.log('   With full addresses, items, references, and status history.');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
