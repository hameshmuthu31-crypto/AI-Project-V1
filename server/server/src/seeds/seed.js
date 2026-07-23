require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const db = require('../models');

async function seed() {
  try {
    await db.sequelize.authenticate();
    console.log('Connected to database');

    // ── Accounts ──
    const accounts = await db.Account.bulkCreate([
      { account_number: '513', name: 'Orion Web Technologies', account_group: 'OrionGroup', active: true },
      { account_number: 'T1001', name: 'TechField Services', account_group: 'TechGroup', active: true },
      { account_number: 'DEL0012', name: 'Delta Logistics', account_group: 'DeltaGroup', active: true },
      { account_number: 'ESP0012', name: 'Esprit Engineering', account_group: 'EspritGroup', active: true },
      { account_number: 'XX01234', name: 'Express Parts Co', account_group: 'ExpressGroup', active: true },
    ]);
    console.log('✓ 5 Accounts');

    // ── Engineers ──
    const engineers = await db.Engineer.bulkCreate([
      { account_id: accounts[1].id, active: 'Y', name: 'Nick Davy', id_code1: 'ENG-PRIVA-D', id_code2: 'NICKD2', country: 'GB', email: 'nick.davy@techfield.com', tel_no: '07700900100', postal_code: 'S61 8BD', cust_site_id: 'PR1', notification_returns_how: 'Text', notification_returns_when: 'Daily', notification_collection_how: 'Text', notification_collection_when: 'Goods', site_pref_1_type: 'SiteId', site_pref_1_code: '400', fsl_type: 'SiteId', fsl_code: '100' },
      { account_id: accounts[1].id, active: 'Y', name: 'Sarah Mitchell', id_code1: 'T1001-Eng2', country: 'GB', email: 'sarah.m@techfield.com', tel_no: '07700900200', postal_code: 'B97 6HA', notification_collection_how: 'Email', notification_collection_when: 'Goods', site_pref_1_type: 'SiteId', site_pref_1_code: '100' },
      { account_id: accounts[0].id, active: 'Y', name: 'James Cooper', id_code1: 'CONENG13', country: 'GB', email: 'james.c@orion.com', tel_no: '07700900300', postal_code: 'WR10 1BN' },
      { account_id: accounts[2].id, active: 'Y', name: 'Mike Peters', id_code1: 'DEL-ENG-01', country: 'GB', email: 'mike.p@delta.com', tel_no: '07700900400', postal_code: 'LS1 4AP' },
      { account_id: accounts[3].id, active: 'Y', name: 'Steve Skill', id_code1: 'STESKILL', country: 'ES', email: 'steve@esprit.com', tel_no: '0034600929072', postal_code: '28001' },
      { account_id: accounts[1].id, active: 'N', name: 'Tom Wilson', id_code1: 'T1001-Eng3', country: 'GB', email: 'tom.w@techfield.com', tel_no: '07700900500', postal_code: 'M1 1AA' },
      { account_id: accounts[4].id, active: 'Y', name: 'Bryan Jones', id_code1: '8245', country: 'GB', email: 'bryan@express.com', tel_no: '07700900600', postal_code: 'EC1A 1BB' },
    ]);
    console.log('✓ 7 Engineers');

    // ── Parts ──
    const parts = await db.Part.bulkCreate([
      { account_id: accounts[0].id, part_nr: 'CA50', description: 'Cable Assembly 50cm', active: 'Y', commercial_currency: 'GBP', commercial_value: 25.00, weight_unit: 'KG', weight_value: 0.5, label_size: 'Normal', serial_reqd: 'No' },
      { account_id: accounts[0].id, part_nr: 'BR45', description: 'Bracket Assembly', active: 'Y', commercial_currency: 'GBP', commercial_value: 8.50, weight_unit: 'KG', weight_value: 1.2, pack_qty: 5 },
      { account_id: accounts[0].id, part_nr: 'NET51', description: '30mm Nuts/Bolts', active: 'Y', commercial_currency: 'GBP', commercial_value: 12.50, weight_unit: 'KG', weight_value: 1.1, label_size: 'Small', pack_check_count: 'Y', pack_qty: 100, serial_format: 'ANNN', serial_reqd: 'No' },
      { account_id: accounts[0].id, part_nr: 'CC1001', description: 'Camera HD Pro', active: 'Y', commercial_currency: 'GBP', commercial_value: 450.00, weight_unit: 'KG', weight_value: 2.3, serial_reqd: 'Entry', serial_unique: 'Yes', customs_comm_code: 'CGCOMM1', customs_country: 'GB', customs_currency: 'GBP', customs_value: 400.00 },
      { account_id: accounts[0].id, part_nr: 'CC1002', description: 'Camera Ultra 4K', active: 'Y', commercial_currency: 'GBP', commercial_value: 780.00, weight_unit: 'KG', weight_value: 1.8, serial_reqd: 'Both' },
      { account_id: accounts[0].id, part_nr: 'CC1003', description: 'Camera Basic', active: 'Y', commercial_currency: 'GBP', commercial_value: 150.00, weight_unit: 'KG', weight_value: 0.8 },
      { account_id: accounts[1].id, part_nr: '14007', description: 'GDrive 500G 2014', active: 'Y', commercial_currency: 'GBP', commercial_value: 65.00, weight_unit: 'KG', weight_value: 0.3, serial_reqd: 'Received' },
      { account_id: accounts[1].id, part_nr: '11003', description: 'MacBookPro 13inch 2012', active: 'Y', commercial_currency: 'GBP', commercial_value: 1200.00, weight_unit: 'KG', weight_value: 1.5, serial_reqd: 'Entry', serial_unique: 'Yes', dimensions_unit: 'cms', max_height: 2, max_length: 31, max_width: 22 },
      { account_id: accounts[1].id, part_nr: '12001', description: 'Display Panel 24inch', active: 'Y', commercial_currency: 'GBP', commercial_value: 350.00, weight_unit: 'KG', weight_value: 5.5, dimensions_unit: 'cms', max_height: 40, max_length: 60, max_width: 10, oversized: 'N' },
      { account_id: accounts[2].id, part_nr: '0104000021', description: 'Network Switch 48P', active: 'Y', commercial_currency: 'GBP', commercial_value: 890.00, weight_unit: 'KG', weight_value: 4.2, serial_reqd: 'Entry' },
      { account_id: accounts[4].id, part_nr: 'TS45-67234', description: 'Telecom Module V3', active: 'Y', commercial_currency: 'GBP', commercial_value: 220.00, weight_unit: 'KG', weight_value: 1.1, serial_reqd: 'Both' },
      { account_id: accounts[0].id, part_nr: 'BL25', description: 'Battery Li-Ion 25Wh', active: 'Y', commercial_currency: 'GBP', commercial_value: 45.00, weight_unit: 'KG', weight_value: 0.4, haz_un_cat: '9', haz_un_nr: '3481' },
    ]);
    console.log('✓ 12 Parts');

    // ── Addresses ──
    const addresses = await db.Address.bulkCreate([
      { address_type: 'SiteId', address_code: '100', address1: 'Main Warehouse', address2: 'Industrial Estate', address3: 'Edward Street', address4: 'Redditch', country: 'GB', postal_code: 'B97 6HA', contact_name: 'Warehouse Manager', contact_company: 'OrionWT', contact_phone: '01onal527000' },
      { address_type: 'SiteId', address_code: '201', address1: 'York FSL', address2: 'Distribution Centre', address3: 'Clifton Moor', address4: 'York', country: 'GB', postal_code: 'YO30 4XL', contact_name: 'York Manager' },
      { address_type: 'SiteId', address_code: '400', address1: 'South Depot', address2: 'Reading Business Park', address3: 'Basingstoke Road', address4: 'Reading', country: 'GB', postal_code: 'RG2 0NH' },
      { address_type: 'SiteId', address_code: '500', address1: 'North Depot', address2: 'Leeds Enterprise Zone', address3: 'Hunslet Road', address4: 'Leeds', country: 'GB', postal_code: 'LS10 1JQ' },
      { address_type: 'CustSiteId', address_code: 'PR1', address1: 'Customer Office', address2: '15 Market Square', address3: 'Rotherham', address4: 'South Yorkshire', country: 'GB', postal_code: 'S60 1QY', contact_name: 'Site Receptionist' },
      { address_type: 'Full', address1: 'OrionWT Ltd', address2: '2', address3: 'Newlands', address4: 'Pershore', country: 'GB', postal_code: 'WR10 1BN', contact_name: 'David Travers', contact_company: 'OrionWT Ltd', contact_email: 'david@orionwt.co.uk', contact_comment: 'Leave outside' },
      { address_type: 'CustSiteId', address_code: 'ATM', address1: 'ATM Service Centre', address2: '42 High Street', address3: 'Birmingham', address4: 'West Midlands', country: 'GB', postal_code: 'B1 1AA' },
      { address_type: 'SiteId', address_code: '102', address1: 'Repair Centre', address2: 'Tech Park', address3: 'Solihull', address4: 'West Midlands', country: 'GB', postal_code: 'B91 3QJ' },
      { address_type: 'SiteId', address_code: '043', address1: 'Midlands Hub', address2: 'Central Way', address3: 'Coventry', address4: 'West Midlands', country: 'GB', postal_code: 'CV1 2TT' },
      { address_type: 'Full', address1: 'Express Parts HQ', address2: '88 Fleet Street', address3: 'London', address4: 'Greater London', country: 'GB', postal_code: 'EC4A 2DQ', contact_name: 'Dispatch', contact_company: 'Express Parts Co', contact_phone: '02071230000' },
    ]);
    console.log('✓ 10 Addresses');

    // ── Consignments ──
    const cons = [];
    const c1 = await db.Consignment.create({ account_id: accounts[0].id, message_id: '10009', creation_time: new Date('2024-12-12T08:00:00Z'), origin_id: addresses[0].id, destination_id: addresses[5].id, service_name: 'CONNextDay', service_type: 'CON', carrier_name: 'DHL', description: 'IT Equipment Delivery', qty: 2, weight_unit: 'KG', weight_value: 42.0, status: 'COMP' });
    cons.push(c1);
    await db.ConsignmentItem.bulkCreate([
      { consignment_id: c1.id, item_no: 1, customer_barcode: 'MW0001', part_nr: 'CA50', weight_unit: 'KG', weight_value: 25.0 },
      { consignment_id: c1.id, item_no: 2, customer_barcode: 'MW0002', part_nr: 'BR45', weight_unit: 'KG', weight_value: 17.0 },
    ]);

    const c2 = await db.Consignment.create({ account_id: accounts[1].id, message_id: '10016', creation_time: new Date('2025-01-15T10:30:00Z'), origin_id: addresses[1].id, destination_id: addresses[4].id, service_name: 'CONNextDay', service_type: 'CON', carrier_name: 'FedEx', description: 'Laptop replacement', qty: 1, weight_unit: 'KG', weight_value: 1.5, status: 'OUT' });
    cons.push(c2);
    await db.ConsignmentItem.create({ consignment_id: c2.id, item_no: 1, customer_barcode: 'LT-2025-001', part_nr: '11003', weight_unit: 'KG', weight_value: 1.5 });

    const c3 = await db.Consignment.create({ account_id: accounts[0].id, message_id: '10020', creation_time: new Date('2025-03-20T14:00:00Z'), origin_id: addresses[0].id, destination_id: addresses[9].id, service_name: 'CONSameDay', service_type: 'CON', carrier_name: 'DPD', description: 'Camera equipment urgent', qty: 3, weight_unit: 'KG', weight_value: 5.0, status: 'RDY' });
    cons.push(c3);
    await db.ConsignmentItem.bulkCreate([
      { consignment_id: c3.id, item_no: 1, customer_barcode: 'CAM-001', part_nr: 'CC1001', weight_unit: 'KG', weight_value: 2.3 },
      { consignment_id: c3.id, item_no: 2, customer_barcode: 'CAM-002', part_nr: 'CC1002', weight_unit: 'KG', weight_value: 1.8 },
      { consignment_id: c3.id, item_no: 3, customer_barcode: 'BAT-001', part_nr: 'BL25', weight_unit: 'KG', weight_value: 0.4 },
    ]);

    const c4 = await db.Consignment.create({ account_id: accounts[2].id, message_id: '10025', creation_time: new Date('2025-06-01T09:00:00Z'), origin_id: addresses[3].id, destination_id: addresses[6].id, service_name: 'CONNextDay', service_type: 'CON', description: 'Network switch install', qty: 1, weight_unit: 'KG', weight_value: 4.2, status: 'REQ' });
    cons.push(c4);
    await db.ConsignmentItem.create({ consignment_id: c4.id, item_no: 1, customer_barcode: 'NSW-001', part_nr: '0104000021', weight_unit: 'KG', weight_value: 4.2 });

    const c5 = await db.Consignment.create({ account_id: accounts[0].id, message_id: '10030', creation_time: new Date('2025-06-10T07:30:00Z'), origin_id: addresses[2].id, destination_id: addresses[8].id, service_name: 'PUDOEng', service_type: 'PUDO', description: 'Parts for engineer pickup', qty: 5, weight_unit: 'KG', weight_value: 6.0, status: 'ACK' });
    cons.push(c5);
    console.log('✓ 5 Consignments with Items');

    // ── Jobs ──
    const j1 = await db.Job.create({ account_id: accounts[1].id, message_id: '100107062', creation_time: new Date('2025-02-01T11:30:04Z'), call_nr: '013609201302107062', job_nr: '013609201302107062-1-80123', delivery_instructions: 'Confirm arrival time', job_instructions: 'Replace faulty display on unit', collection_priority: 'NEXTDAY', service_name: 'JOBInstallUsed', service_type: 'JOB', service_sub_type: 'Install', service_sub_type2: 'Used', engineer_id: engineers[1].id, origin_id: addresses[0].id, status: 'COMP' });
    await db.JobPickItem.create({ job_id: j1.id, part_nr: '14007', qty: 1 });
    const jc1 = await db.JobClosure.create({ job_id: j1.id, account_id: accounts[1].id, message_id: '100107064', call_nr: '013609201302107062', job_nr: '013609201302107062-1-80123', closure_name: 'Sarah Mitchell', engineer_id_code1: 'T1001-Eng2', request_nr: 133, arrival_actual: new Date('2025-02-02T10:55:00'), work_start: new Date('2025-02-02T11:00:00'), work_finish: new Date('2025-02-02T12:30:00'), departure: new Date('2025-02-02T12:50:00'), service_name: 'JOBInstallUsed', service_type: 'JOB', service_sub_type: 'Install', service_sub_type2: 'Used' });
    await db.JobClosureUsedItem.create({ job_closure_id: jc1.id, part_nr: '12001', unit_id: '11501' });

    const j2 = await db.Job.create({ account_id: accounts[1].id, message_id: '100207001', creation_time: new Date('2025-04-15T09:00:00Z'), call_nr: 'CALL-2025-0401', job_nr: 'JOB-2025-0401-A', job_instructions: 'Install new MacBook and configure', delivery_instructions: 'Ask for reception', collection_priority: 'SAMEDAY', service_name: 'JOBInstallUsed', service_type: 'JOB', service_sub_type: 'Install', service_sub_type2: 'Used', engineer_id: engineers[0].id, destination_id: addresses[4].id, status: 'RDY' });
    await db.JobPickItem.bulkCreate([
      { job_id: j2.id, part_nr: '11003', qty: 1, serial1: 'SN-MAC-2025-001' },
      { job_id: j2.id, part_nr: '14007', qty: 2 },
    ]);

    const j3 = await db.Job.create({ account_id: accounts[4].id, message_id: '100307001', creation_time: new Date('2025-05-20T14:30:00Z'), call_nr: 'CALL-2025-0520', job_nr: 'JOB-2025-0520-B', job_instructions: 'Swap telecom module - customer reports intermittent failure', collection_priority: 'NEXTDAY', delivery_priority: 'NEXTDAY', service_name: 'JOBExchFail', service_type: 'JOB', service_sub_type: 'Exch', service_sub_type2: 'Fail', engineer_id: engineers[6].id, status: 'REQ', sla_delivery: new Date('2025-05-21T12:00:00'), sla_job: new Date('2025-05-22T17:00:00') });
    await db.JobPickItem.create({ job_id: j3.id, part_nr: 'TS45-67234', qty: 1 });

    const j4 = await db.Job.create({ account_id: accounts[2].id, message_id: '100407001', creation_time: new Date('2025-06-10T08:00:00Z'), call_nr: 'CALL-2025-0610', job_nr: 'JOB-2025-0610-C', job_instructions: 'Collect faulty network switch for return', service_name: 'JOBCollectRTS', service_type: 'JOB', service_sub_type: 'Collect', engineer_id: engineers[3].id, destination_id: addresses[6].id, status: 'ACK' });
    console.log('✓ 4 Jobs with PickItems & Closure');

    // ── Picks ──
    const p1 = await db.Pick.create({ account_id: accounts[0].id, message_id: '10010', creation_time: new Date('2025-01-20T08:30:00Z'), origin_id: addresses[0].id, engineer_id: engineers[2].id, service_name: 'PICKEng', service_type: 'PICK', stock_status: 'STOCK', status: 'COMP' });
    await db.PickItem.create({ pick_id: p1.id, part_nr: 'NET51', qty: 50, item_no: 1 });

    const p2 = await db.Pick.create({ account_id: accounts[1].id, message_id: '10011', creation_time: new Date('2025-03-10T10:00:00Z'), origin_id: addresses[1].id, destination_id: addresses[4].id, service_name: 'PICKIntersite', service_type: 'PICK', stock_status: 'STOCK', status: 'RDY' });
    await db.PickItem.bulkCreate([
      { pick_id: p2.id, part_nr: '14007', qty: 3, item_no: 1 },
      { pick_id: p2.id, part_nr: '12001', qty: 1, item_no: 2 },
    ]);

    const p3 = await db.Pick.create({ account_id: accounts[0].id, message_id: '10012', creation_time: new Date('2025-06-15T06:00:00Z'), origin_id: addresses[0].id, service_name: 'PICKSamedayOOH', service_type: 'PICK', service_priority: 'OOH', stock_status: 'STOCK', status: 'REQ' });
    await db.PickItem.create({ pick_id: p3.id, part_nr: 'CC1001', qty: 1, item_no: 1, serial1: 'SN-CAM-001' });
    console.log('✓ 3 Picks with Items');

    // ── Stock Items ──
    await db.StockItem.bulkCreate([
      { account_id: accounts[0].id, part_nr: 'NET51', description: '30mm Nuts/Bolts', pack_qty: 100, qty: 5, serial1: 'A001', serial2: 'A002', service_name: 'REPLENstock', site_id: '100', stock_item_no: 156, stock_status: 'STOCK', message_id: '132801' },
      { account_id: accounts[0].id, part_nr: 'CC1003', description: 'Camera Basic', pack_qty: 1, qty: 3, serial1: '513RY2', service_name: 'REPLENstock', site_id: '100', stock_item_no: 66, stock_status: 'STOCK', message_id: '132802' },
      { account_id: accounts[0].id, part_nr: 'CC1002', description: 'Camera Ultra 4K', pack_qty: 1, qty: 1, serial1: '1328020', serial2: '1328021', service_name: 'REPLENstock', site_id: '500', stock_item_no: 180, stock_status: 'STOCK', message_id: '132803' },
      { account_id: accounts[0].id, part_nr: 'BR45', description: 'Bracket Assembly', pack_qty: 5, qty: 10, service_name: 'REPLENstock', site_id: '100', stock_item_no: 113, stock_status: 'STOCK', message_id: '132804' },
      { account_id: accounts[0].id, part_nr: 'BL25', description: 'Battery Li-Ion 25Wh', pack_qty: 1, qty: 8, service_name: 'REPLENstock', site_id: '100', stock_item_no: 200, stock_status: 'STOCK', message_id: '132805' },
      { account_id: accounts[1].id, part_nr: '14007', description: 'GDrive 500G 2014', pack_qty: 1, qty: 12, serial1: 'TelnetT1002Act1', serial2: 'TelnetT1002Act1', service_name: 'REPLENstock', site_id: '100', stock_item_no: 192, stock_status: 'STOCK', message_id: '132806' },
      { account_id: accounts[1].id, part_nr: '11003', description: 'MacBookPro 13inch', pack_qty: 1, qty: 2, service_name: 'REPLENstock', site_id: '201', stock_item_no: 178, stock_status: 'STOCK', message_id: '132807' },
      { account_id: accounts[1].id, part_nr: '12001', description: 'Display Panel 24inch', pack_qty: 1, qty: 4, service_name: 'REPLENstock', site_id: '100', stock_item_no: 210, stock_status: 'STOCK', message_id: '132808' },
      { account_id: accounts[2].id, part_nr: '0104000021', description: 'Network Switch 48P', pack_qty: 1, qty: 6, service_name: 'REPLENstock', site_id: '400', stock_item_no: 250, stock_status: 'HOLD', return_exception: 'R10', message_id: '132809' },
      { account_id: accounts[4].id, part_nr: 'TS45-67234', description: 'Telecom Module V3', pack_qty: 1, qty: 3, service_name: 'REPLENstock', site_id: '100', stock_item_no: 300, stock_status: 'STOCK', message_id: '132810' },
    ]);
    console.log('✓ 10 Stock Items');

    // ── Returns ──
    const r1 = await db.Return.create({ account_id: accounts[0].id, message_id: '12180001', creation_time: new Date('2025-01-05T08:00:00Z'), origin_id: addresses[4].id, destination_id: addresses[0].id, call_nr: '121801', job_nr: '121801 with PMF', job_instructions: 'Collect from Office', delivery_instructions: 'Use a Trolley', sla_target_time: new Date('2025-01-06T13:00:00Z'), job_service: 'JOBCollectRTS', service_name: 'CONNextDay', status: 'COMP' });
    await db.ReturnItem.create({ return_id: r1.id, part_nr: 'BR45', return_ex: 'R10', return_ex_comment: 'Damaged bracket', serial1: '55', service_name: 'CONReturn', return_type: 'RTRN' });

    const r2 = await db.Return.create({ account_id: accounts[1].id, message_id: '12180002', creation_time: new Date('2025-04-20T09:00:00Z'), origin_id: addresses[4].id, destination_id: addresses[7].id, call_nr: 'RET-2025-001', job_nr: 'RET-2025-001-A', job_instructions: 'Return faulty drives', service_name: 'CONReturn', status: 'RDY' });
    await db.ReturnItem.bulkCreate([
      { return_id: r2.id, part_nr: '14007', return_ex: 'R05', return_ex_comment: 'Drive making clicking noise', return_type: 'RTRN', serial1: 'GD-FAIL-001' },
      { return_id: r2.id, part_nr: '14007', return_ex: 'R05', return_type: 'RTRN', serial1: 'GD-FAIL-002' },
    ]);

    const r3 = await db.Return.create({ account_id: accounts[2].id, message_id: '12180003', creation_time: new Date('2025-06-01T11:00:00Z'), destination_id: addresses[0].id, service_name: 'CONReturn', status: 'REQ' });
    await db.ReturnItem.create({ return_id: r3.id, part_nr: '0104000021', return_type: 'RTRN', return_ex: 'R20', return_ex_comment: 'Warranty replacement' });
    console.log('✓ 3 Returns with Items');

    // ── Repairs ──
    await db.Repair.bulkCreate([
      { account_id: accounts[2].id, message_id: '45765459', job_nr: '71-1-80037', item_owner_type: 'CUSTOMER', item_owner_account: 'DEL0012', item_part_nr: '0104000021', item_unit_id: '8279860201', origin_site_id: '102', origin_site_id_alt3: '001', onward_return_site_id: '100', onward_return_site_id_alt3: '001', return_site_id: '102', return_site_id_alt3: '001', repair_agent_code: '0000000001', repair_agent_name: 'TECH WORKSHOP', repair_destination: '0000000001', request_nr: 40529, repair_status: '110', repair_comment: 'At Equipment Repairers', serviceability: 'BAD' },
      { account_id: accounts[1].id, message_id: '45765460', job_nr: '72-1-80038', item_owner_type: 'CUSTOMER', item_owner_account: 'T1001', item_part_nr: '14007', item_unit_id: '1550201', origin_site_id: '100', repair_agent_code: '0000000002', repair_agent_name: 'DRIVE RECOVERY LTD', repair_destination: '0000000002', request_nr: 40530, repair_status: '100' },
      { account_id: accounts[4].id, message_id: '45765461', job_nr: '73-1-80039', item_owner_type: 'CUSTOMER', item_owner_account: 'XX01234', item_part_nr: 'TS45-67234', item_unit_id: '3001', origin_site_id: '100', repair_agent_code: '0000000001', repair_agent_name: 'TECH WORKSHOP', repair_destination: '0000000001', request_nr: 40531, completion_serial_nr: '012345', completion_invoice_nr: '9876521', completion_final_status: 'GOOD', repair_status: '999', repair_comment: 'Repair completed' },
    ]);
    const repairWithQuote = await db.Repair.findOne({ where: { message_id: '45765461' } });
    await db.RepairQuote.create({ repair_id: repairWithQuote.id, quote_ref: '00223344', labour_currency: 'GBP', labour_value: 43.12, material_currency: 'GBP', material_value: 45.32, quote_currency: 'GBP', quote_value: 94.34 });
    console.log('✓ 3 Repairs with Quote');

    // ── Carrier Events ──
    await db.CarrierEvent.bulkCreate([
      { account_id: accounts[0].id, message_id: '5000001', creation_time: new Date('2025-01-10T11:30:04Z'), carrier_id: 'DHL', carrier_reference: 'BP000X1', event: 'collected', event_date_time: new Date('2025-01-10T09:00:00'), site_id: '100' },
      { account_id: accounts[0].id, message_id: '5000002', creation_time: new Date('2025-01-10T18:00:00Z'), carrier_id: 'DHL', carrier_reference: 'BP000X1', event: 'transit', event_date_time: new Date('2025-01-10T15:30:00'), site_id: '043' },
      { account_id: accounts[0].id, message_id: '5000003', creation_time: new Date('2025-01-11T08:00:00Z'), carrier_id: 'DHL', carrier_reference: 'BP000X1', event: 'delivered', event_date_time: new Date('2025-01-11T07:40:00'), recipient_name: 'David Travers', site_id: '043' },
      { account_id: accounts[1].id, message_id: '5000004', creation_time: new Date('2025-03-11T10:00:00Z'), carrier_id: 'FedEx', carrier_reference: 'ABC1234551', event: 'collected', event_date_time: new Date('2025-03-11T09:15:00'), site_id: '201' },
      { account_id: accounts[1].id, message_id: '5000005', creation_time: new Date('2025-03-12T06:00:00Z'), carrier_id: 'FedEx', carrier_reference: 'ABC1234551', event: 'out_for_delivery', event_date_time: new Date('2025-03-12T05:45:00'), site_id: '400' },
    ]);
    console.log('✓ 5 Carrier Events');

    // ── Customer Tracking ──
    await db.CustomerTracking.bulkCreate([
      { account_id: accounts[1].id, message_id: '10012', creation_time: new Date('2025-02-15T09:00:00Z'), engineer_id_code1: 'T1001-Eng2', event_type: 'Received', event_date_time: new Date('2025-02-15T08:45:00'), event_name: 'John Smith', request_nr: 12345 },
      { account_id: accounts[1].id, message_id: '10013', creation_time: new Date('2025-04-01T14:00:00Z'), engineer_id_code1: 'T1001-Eng2', event_type: 'Debrief', event_date_time: new Date('2025-04-01T13:30:00'), request_nr: 12346, exception_code: 'R10' },
      { account_id: accounts[0].id, message_id: '10014', creation_time: new Date('2025-06-05T10:00:00Z'), event_type: 'Received', event_date_time: new Date('2025-06-05T09:50:00'), event_name: 'Reception Desk', request_nr: 12347 },
    ]);
    console.log('✓ 3 Customer Tracking Events');

    // ── Requests (generated from operations) ──
    const requests = await db.Request.bulkCreate([
      { account_id: accounts[0].id, request_nr: 1, service_name: 'CONNextDay', service_type: 'CON', status: 'COMP', message_id: '10009', parent_type: 'Consignment', parent_id: cons[0].id },
      { account_id: accounts[1].id, request_nr: 2, service_name: 'CONNextDay', service_type: 'CON', status: 'OUT', message_id: '10016', parent_type: 'Consignment', parent_id: cons[1].id },
      { account_id: accounts[0].id, request_nr: 3, service_name: 'CONSameDay', service_type: 'CON', status: 'RDY', message_id: '10020', parent_type: 'Consignment', parent_id: cons[2].id },
      { account_id: accounts[2].id, request_nr: 4, service_name: 'CONNextDay', service_type: 'CON', status: 'REQ', message_id: '10025', parent_type: 'Consignment', parent_id: cons[3].id },
      { account_id: accounts[0].id, request_nr: 5, service_name: 'PUDOEng', service_type: 'PUDO', status: 'ACK', message_id: '10030', parent_type: 'Consignment', parent_id: cons[4].id },
      { account_id: accounts[1].id, request_nr: 131, service_name: 'PICKIntersite', service_type: 'PICK', status: 'COMP', message_id: '100107062', parent_type: 'Job', parent_id: j1.id },
      { account_id: accounts[1].id, request_nr: 132, service_name: 'PUDOEng', service_type: 'PUDO', status: 'COMP', message_id: '100107062', parent_type: 'Job', parent_id: j1.id },
      { account_id: accounts[1].id, request_nr: 133, service_name: 'JOBInstallUsed', service_type: 'JOB', status: 'COMP', message_id: '100107062', parent_type: 'Job', parent_id: j1.id },
      { account_id: accounts[1].id, request_nr: 134, service_name: 'JOBInstallUsed', service_type: 'JOB', status: 'RDY', message_id: '100207001', parent_type: 'Job', parent_id: j2.id },
      { account_id: accounts[4].id, request_nr: 135, service_name: 'JOBExchFail', service_type: 'JOB', status: 'REQ', message_id: '100307001', parent_type: 'Job', parent_id: j3.id },
      { account_id: accounts[0].id, request_nr: 98, service_name: 'PICKEng', service_type: 'PICK', status: 'COMP', message_id: '10010', parent_type: 'Pick', parent_id: p1.id },
      { account_id: accounts[1].id, request_nr: 99, service_name: 'PICKIntersite', service_type: 'PICK', status: 'RDY', message_id: '10011', parent_type: 'Pick', parent_id: p2.id },
      { account_id: accounts[0].id, request_nr: 150, service_name: 'REPLENstock', service_type: 'REPL', status: 'COMP', message_id: '132801', parent_type: 'StockItem', parent_id: 1 },
      { account_id: accounts[0].id, request_nr: 143, service_name: 'CONNextDay', service_type: 'CON', status: 'COMP', message_id: '12180001', parent_type: 'Return', parent_id: r1.id },
      { account_id: accounts[0].id, request_nr: 145, service_name: 'CONReturn', service_type: 'RTRN', status: 'COMP', message_id: '12180001', parent_type: 'Return', parent_id: r1.id },
    ]);
    console.log('✓ 15 Requests');

    // ── References ──
    await db.Reference.bulkCreate([
      { ref_id: 'Ref1', ref_value: 'MW0001', referenceable_type: 'Request', referenceable_id: requests[0].id },
      { ref_id: 'Ref1', ref_value: 'LT-2025-001', referenceable_type: 'Request', referenceable_id: requests[1].id },
      { ref_id: 'Ref1', ref_value: '013609201302107062-1-80123', referenceable_type: 'Request', referenceable_id: requests[5].id },
      { ref_id: 'Ref2', ref_value: '013609201302107062', referenceable_type: 'Request', referenceable_id: requests[5].id },
      { ref_id: 'Ref1', ref_value: 'MW0002', referenceable_type: 'Request', referenceable_id: requests[10].id },
      { ref_id: 'Ref1', ref_value: '121801 with PMF', referenceable_type: 'Request', referenceable_id: requests[13].id },
    ]);
    console.log('✓ 6 References');

    // ── Status Changes ──
    await db.StatusChange.bulkCreate([
      { request_id: requests[0].id, status: 'REQ', status_time: new Date('2024-12-12T08:00:00'), comment: 'Consignment created' },
      { request_id: requests[0].id, status: 'ACK', status_time: new Date('2024-12-12T10:00:00'), comment: 'Collected by DHL', carrier_name: 'DHL', carrier_reference: 'BP000X1' },
      { request_id: requests[0].id, status: 'RDY', status_time: new Date('2024-12-12T18:00:00'), comment: 'At delivery depot', site_id: '043' },
      { request_id: requests[0].id, status: 'OUT', status_time: new Date('2024-12-13T06:30:00'), comment: 'Out for delivery' },
      { request_id: requests[0].id, status: 'COMP', status_time: new Date('2024-12-13T07:40:00'), comment: 'Delivered', signatory: 'David Travers', site_id: '043', site_id_alt1: '043' },
      { request_id: requests[1].id, status: 'REQ', status_time: new Date('2025-01-15T10:30:00') },
      { request_id: requests[1].id, status: 'ACK', status_time: new Date('2025-01-15T14:00:00'), carrier_name: 'FedEx' },
      { request_id: requests[1].id, status: 'OUT', status_time: new Date('2025-01-16T06:00:00') },
      { request_id: requests[7].id, status: 'REQ', status_time: new Date('2025-02-01T11:30:00') },
      { request_id: requests[7].id, status: 'COMP', status_time: new Date('2025-02-02T12:50:00'), comment: 'Job completed', engineer_id_code1: 'T1001-Eng2', signatory: 'Sarah Mitchell' },
    ]);
    console.log('✓ 10 Status Changes');

    // ── Exceptions ──
    await db.Exception.bulkCreate([
      { code: 'A19', cust_id: 'DAM', details: 'Initial ETA advised as 2025-04-08 06:30', exception_nr: '94556461', short_description: 'Expected Delivery Time', time: new Date('2025-04-08T00:02:03'), request_nr: requests[1].id, service_name: 'PICKSamedayOOH', service_type: 'PICK', carrier_name: 'FedEx', carrier_reference: 'ABC1234551', message_id: '45874053' },
      { code: 'W7', cust_id: 'DAM', details: 'Found during stocktake of bin 192 at 201 York', exception_nr: '1', short_description: 'Stock Discrepancy', time: new Date('2025-05-29T10:56:19'), site_id: '201', site_id_alt1: 'YORKFSL', stock_item_no: 8881586, message_id: '291' },
      { code: 'W8', cust_id: 'DAM', details: 'Item damaged during transit', exception_nr: '2', short_description: 'Transit Damage', time: new Date('2025-06-01T14:30:00'), site_id: '100', request_nr: requests[3].id, message_id: '292' },
    ]);
    console.log('✓ 3 Exceptions');

    // ── Field Items ──
    await db.FieldItem.bulkCreate([
      { account_id: accounts[1].id, asset_id: '0000015101', condition: '1A', location_id: 'T1001-Eng2', location_status: 'ACT', location_type: 'ENG', owner_account: 'T1001', owner_type: 'CUSTOMER', part_description: 'GDrive 500G 2014', part_oem_part_nr: 'T1001-Gdrive5002014', part_nr: '14007', part_return_code: 'Repairable', request_nr: 151, request_type: 'CON', serial1: 'TelnetT1002Act1', serial2: 'TelnetT1002Act1', serviceability: 'GOOD', stock_item: 192, unit_id: '15101' },
      { account_id: accounts[1].id, asset_id: '0000015201', condition: '1A', location_id: 'T1001-Eng2', location_status: 'ACT', location_type: 'ENG', owner_account: 'T1001', owner_type: 'CUSTOMER', part_description: 'GDrive 500G 2014', part_oem_part_nr: 'T1001-Gdrive5002014', part_nr: '14007', part_return_code: 'Repairable', request_nr: 152, request_type: 'CON', serial1: 'TelnetT1002Act2', serviceability: 'GOOD', stock_item: 193, unit_id: '15201' },
      { account_id: accounts[1].id, asset_id: '0000012101', condition: '1A', location_id: '1001', location_status: 'EXP', location_type: 'SITE', owner_account: 'T1001', owner_type: 'CUSTOMER', part_description: 'MacBookPro 13inch 2012', part_oem_part_nr: 'T1001-MacBookPro13inch2012', part_nr: '11003', part_return_code: 'Repairable', request_nr: 121, request_status: 'REQ', request_type: 'REPL', serial1: 'T1001REPL3A1', serviceability: 'GOOD', stock_item: 178, stock_status: 'INBOUND', unit_id: '12101' },
      { account_id: accounts[0].id, asset_id: '0000020001', condition: '1B', location_id: '100', location_status: 'ACT', location_type: 'SITE', owner_account: '513', owner_type: 'CUSTOMER', part_description: 'Camera HD Pro', part_nr: 'CC1001', serviceability: 'GOOD', stock_item: 220, stock_status: 'AVAILABLE', unit_id: '20001' },
      { account_id: accounts[2].id, asset_id: '0000030001', condition: 'BAD', location_id: '102', location_status: 'REP', location_type: 'REP', owner_account: 'DEL0012', owner_type: 'CUSTOMER', part_description: 'Network Switch 48P', part_nr: '0104000021', serviceability: 'BAD', stock_item: 250, unit_id: '30001', call_nr: 'CALL-REP-001' },
    ]);
    console.log('✓ 5 Field Items');

    console.log('\n✅ Seed complete! Summary:');
    console.log('   5 Accounts, 7 Engineers, 12 Parts, 10 Addresses');
    console.log('   5 Consignments, 4 Jobs, 3 Picks, 10 Stock Items');
    console.log('   3 Returns, 3 Repairs, 5 Carrier Events');
    console.log('   3 Customer Tracking, 15 Requests, 6 References');
    console.log('   10 Status Changes, 3 Exceptions, 5 Field Items');

    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seed();
