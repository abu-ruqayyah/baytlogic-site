exports.handler = async function(event, context) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
      },
      body: ""
    };
  }

  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { certId } = JSON.parse(event.body || "{}");

    if (!certId || certId.trim() === "") {
      return { 
        statusCode: 400, 
        body: JSON.stringify({ error: "Please enter a certificate number." }) 
      };
    }

    // Secure database of valid certificates. 
    // New graduates are added here with padded ID formatting (e.g. BLT-2026-018).
    const certificateDatabase = {
      "BLT-2026-001": {
        name: "Ahmad Adamu Zakari",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "April 2, 2026",
        partner: "Nurtureroots Foundation",
        status: "Valid"
      },
      "BLT-2026-002": {
        name: "Abdulkadir Ahmed Tataru",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "April 2, 2026",
        partner: "Nurtureroots Foundation",
        status: "Valid"
      },
      "BLT-2026-003": {
        name: "Sulaiman Jibril Babayo",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "April 2, 2026",
        partner: "Nurtureroots Foundation",
        status: "Valid"
      },
      "BLT-2026-004": {
        name: "Dahiru Adamu",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "April 2, 2026",
        partner: "Nurtureroots Foundation",
        status: "Valid"
      },
      "BLT-2026-005": {
        name: "Saeed Haruna Saeed",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-006": {
        name: "Maryam Muhammad Ahmad",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-007": {
        name: "Toyyibat Abiola Shittu",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-008": {
        name: "Abdulshaheed Umar Chinade",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-009": {
        name: "Muhammad Bello Abubakar",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-010": {
        name: "Muhammad Ballo Mufty",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-011": {
        name: "Niimatullah Abimbola Shittu",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-012": {
        name: "Haleemat Suad Muhammad Ballo",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-013": {
        name: "Shamsuddeen Muhammad Ishaq",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-014": {
        name: "Ibrahim Muhammad Ballo",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-015": {
        name: "Na'ima Muhammad Ishaq",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-016": {
        name: "Abdullahi Rabi'u Muhammad",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      "BLT-2026-017": {
        name: "Abubakar Muhammad Chinade",
        course: "Young Innovators Robotics Bootcamp - Level 1",
        issueDate: "April 24, 2026",
        partner: "Nasscomsoft",
        status: "Valid"
      },
      // --- NEW GRADUATES: June 17, 2026 Masterclass ---
      "BLT-2026-018": {
        name: "Moshood Lukman Sekoni",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-019": {
        name: "Ismail Abdullahi",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-020": {
        name: "Muhammad Ukasha Abdullahi",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-021": {
        name: "Abdulquadir Folorunso Adeshina",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-022": {
        name: "Auwal Yahaya",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-023": {
        name: "Abdullahi Yusuf Umar",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-024": {
        name: "Fasilat Olopade Olawunmi",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-025": {
        name: "Kareem Saheed Adeniyi",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-026": {
        name: "Salihu Adamu Deba",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "June 17, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-027": {
        name: "Yakubu Haruna",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "November 13, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-2026-028": {
        name: "Murtala Muhammad Sha'aban",
        course: "Smart Home Automation & CCTV Master Class",
        issueDate: "November 13, 2026",
        partner: "None",
        status: "Valid"
      },
      "BLT-GMB-2026-001": {
        name: "Abubakar Maigari Bello",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-002": {
        name: "Stephen Jethro",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-003": {
        name: "Shedrack James",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-004": {
        name: "Hauwa'u Saidu Musa",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-005": {
        name: "Sulaiman Abdullahi",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-006": {
        name: "Saratu Samson",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-007": {
        name: "Maryam Abubakar Ribadu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-008": {
        name: "Hauwau Umar Usman",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-009": {
        name: "Mohammed Amir Abubakar",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-010": {
        name: "Danjuma Muhammad Sani",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-011": {
        name: "Ibrahim Aliyu Saidu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-012": {
        name: "Benjamin Mercy Bekilo",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-013": {
        name: "Mohammed Bello",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-014": {
        name: "Ibrahim Yahaya Ibrahim",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-015": {
        name: "Shuaibu Alhaji Bala",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-016": {
        name: "Muhammad Salim Abubakar",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-017": {
        name: "Haruna Danburam",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-018": {
        name: "Naja'atu Saidu Musa",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-019": {
        name: "Aliyu Shuaibu Usman",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-020": {
        name: "Nuruddeen Danjuma Ribadu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-021": {
        name: "Mahmud Ibrahim Difa",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-022": {
        name: "Uwais Abdulkarim Kwami",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-023": {
        name: "Abubakar Isa Malala",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-024": {
        name: "Asma'u Abdulkadir Ibrahim",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-025": {
        name: "Adamu Shuaibu Adamu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-026": {
        name: "Ridwan A. Muhammad",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-027": {
        name: "Hauwau Babawuro Ibrahim",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-028": {
        name: "Auwal Adamu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-029": {
        name: "Sadiya Garba",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-030": {
        name: "Catherine Chinenye Abbas",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-031": {
        name: "Usman Abdulkarim Kwami",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-032": {
        name: "John Martins Christopher",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-033": {
        name: "Mustapha Yakubu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-034": {
        name: "Sulaiman Abdulaziz",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-035": {
        name: "Faisal Isah Abdullahi",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-036": {
        name: "Sulaiman Dahiru Rasheed",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-037": {
        name: "Yusuf Hammaiyo",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-038": {
        name: "Abubakar Umar",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-039": {
        name: "Duba Abel Bitrus",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-040": {
        name: "Muhammad Wabili Ahmad",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-041": {
        name: "Suleiman Musa Adamu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-042": {
        name: "Adamu Ahmad",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-043": {
        name: "Asiya Abubakar Magayaki",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-044": {
        name: "Azeeza Ibrahim Abdullahi",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-045": {
        name: "Bello Usman Adamu",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-046": {
        name: "Ishaku Sabe",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-047": {
        name: "Aishatu Hamza Umar",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-048": {
        name: "Halima Yusuf Yau",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      },
      "BLT-GMB-2026-049": {
        name: "Maryam Bashir Isma'il",
        course: "Smart Home Automation and CCTV Installation",
        issueDate: "November 28, 2026",
        partner: "Hamjik Care Initiative (Gombe State University)",
        status: "Valid"
      }
    };

    function getPartnerByCertId(certId) {
      if (!certId) return "Hamjik Care Initiative";
      const match = certId.match(/(\d+)$/);
      if (!match) return "Hamjik Care Initiative";
      const num = parseInt(match[1], 10);
      if (num >= 1 && num <= 4) return "Nurtureroots Foundation";
      if (num >= 5 && num <= 17) return "Nasscomsoft";
      if (num >= 18 && num <= 28) return "None";
      if (num >= 29 && num <= 67) return "Hamjik Care Initiative";
      return "Hamjik Care Initiative";
    }

    // 1. Clean formatting: Strip out all whitespaces and make uppercase
    let searchId = certId.replace(/\s+/g, "").toUpperCase();

    // 2. Fix potential typo formats (e.g. BLT2026018 -> BLT-2026-018)
    if (searchId.startsWith("BLT2026")) {
      searchId = "BLT-2026-" + searchId.substring(7);
    }

    // 3. Normalize leading zero padding (e.g. BLT-2026-18 -> BLT-2026-018)
    if (searchId.startsWith("BLTGMB2026")) { searchId = "BLT-GMB-2026-" + searchId.substring(10); }
    const match = searchId.match(/^(BLT-(?:GMB-)?2026-)(\d+)$/);
    if (match) {
      const prefix = match[1];
      const numericPart = match[2].padStart(3, '0');
      searchId = prefix + numericPart;
    }

    const result = certificateDatabase[searchId];

    if (result) {
      // Ensure partner field is attached
      if (!result.partner) {
        result.partner = getPartnerByCertId(searchId);
      }
      return {
        statusCode: 200,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*" // Allow cross-origin requests
        },
        body: JSON.stringify({ success: true, data: { id: searchId, ...result } })
      };
    } else {
      // Certificate not found
      return {
        statusCode: 404,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*" 
        },
        body: JSON.stringify({ success: false, error: "Invalid or unrecognized certificate number." })
      };
    }

  } catch (err) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: "Server error occurred." }) 
    };
  }
};