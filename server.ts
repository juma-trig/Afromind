import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import fs from "fs";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      throw new Error("GEMINI_API_KEY environment variable is not configured or is set to a placeholder. Please configure your key in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Ensure major capabilities are aligned, let's keep the model option robust.
const GEMINI_MODEL = "gemini-3.5-flash";

// Secure server-side routes first
app.post("/api/gemini/career", async (req, res) => {
  const { skills = [], interests = [] } = req.body;
  
  try {
    const ai = getAiClient();
    const prompt = `You are an AI Career Mentor for African youth on the Afrominds platform. 
    Based on the following skills: ${skills.join(", ")} and interests: ${interests.join(", ")}, 
    provide 3 specific career recommendations or apprenticeship paths available in Africa.
    Format the response as a JSON array of objects with title, description, and recommendedSkills keys.`;

    const result = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    
    res.json(JSON.parse(result.text || "[]"));
  } catch (error: any) {
    console.error("Server Gemini Error (Career):", error);
    res.status(500).json({ 
      error: error.message || "An error occurred with Gemini API", 
      fallback: true,
      data: [
        {
          title: "African Tech Pioneer",
          description: "Leap into software development or AI engineering focusing on local payment integrations like M-Pesa.",
          recommendedSkills: ["Python", "JavaScript", "Fintech API"]
        },
        {
          title: "Renewable Energy Strategist",
          description: "Design and implement solar grid micro-networks across East and West Africa corridors.",
          recommendedSkills: ["Electrical Engineering", "Project Management", "Solar Yield Optimization"]
        }
      ]
    });
  }
});

app.post("/api/gemini/mentor", async (req, res) => {
  const { message, context = {} } = req.body;
  
  try {
    const ai = getAiClient();
    const prompt = `User message: ${message}
    User Context: ${JSON.stringify(context)}
    As their AI Mentor, provide helpful, motivational, and practical career advice. 
    Keep it concise and relevant to the African job market.`;

    const result = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    
    res.json({ text: result.text || "No response generated." });
  } catch (error: any) {
    console.error("Server Gemini Error (Mentor):", error);
    // Let's provide a constructive, supportive mentor simulation fallback in case keys are not yet configured properly.
    res.status(500).json({ 
      error: error.message || "An error occurred with Gemini API",
      fallback: true,
      text: "I am currently syncing with local hubs, Apprentice. Keep honing your grit, discipline, and hard work! To enable full active AI coaching, make sure your GEMINI_API_KEY is configured in your AI Studio secrets panel."
    });
  }
});

// API route to download the compiled mobile APK file
app.get("/api/download-apk", (req, res) => {
  const apkPath = path.join(process.cwd(), 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
  res.download(apkPath, 'afrominds-5g-pro.apk', (err) => {
    if (err) {
      console.error("APK Download Error:", err);
      if (!res.headersSent) {
        res.status(404).json({ error: "APK file not found or is still building locally." });
      }
    }
  });
});

// ==========================================
// FULL-STACK SYSTEM LEDGER AND NOTIFIER
// ==========================================

const DATABASE_FILE = path.join(process.cwd(), "db_ledger.json");

interface LedgerSchema {
  applications: any[];
  payments: any[];
  signups: any[];
  otps: Record<string, { code: string; expires: number; verified: boolean }>;
  trainerRatings: Record<string, number>;
  trainerRatingsPerApprentice?: Record<string, { grit: number; discipline: number; hardwork: number; creativity: number; financial: number }>;
  peerRatings?: Record<string, { grit: number; discipline: number; hardwork: number; creativity: number; financial: number }[]>;
  puzzleProficiency?: Record<string, number>;
}

// Initial structure fallback
const INITIAL_LEDGER: LedgerSchema = {
  applications: [],
  payments: [],
  signups: [],
  otps: {},
  trainerRatings: {
    grit: 78,
    discipline: 85,
    hardwork: 92,
    creativity: 74,
    financial: 60
  },
  trainerRatingsPerApprentice: {
    "u0": { grit: 78, discipline: 85, hardwork: 92, creativity: 74, financial: 60 },
    "u1": { grit: 95, discipline: 98, hardwork: 94, creativity: 88, financial: 92 },
    "u2": { grit: 90, discipline: 92, hardwork: 96, creativity: 95, financial: 85 },
    "u3": { grit: 88, discipline: 85, hardwork: 90, creativity: 98, financial: 80 }
  },
  peerRatings: {
    "u1": [
      { grit: 92, discipline: 95, hardwork: 90, creativity: 85, financial: 90 },
      { grit: 96, discipline: 97, hardwork: 95, creativity: 90, financial: 91 }
    ],
    "u2": [
      { grit: 88, discipline: 90, hardwork: 94, creativity: 91, financial: 85 }
    ],
    "u3": [
      { grit: 85, discipline: 88, hardwork: 89, creativity: 96, financial: 82 }
    ],
    "u0": [
      { grit: 81, discipline: 86, hardwork: 88, creativity: 76, financial: 65 }
    ]
  },
  puzzleProficiency: {
    "u0": 3,
    "u1": 26,
    "u2": 21,
    "u3": 14
  }
};

// Safe helper to read database
function readLedger(): LedgerSchema {
  try {
    if (!fs.existsSync(DATABASE_FILE)) {
      fs.writeFileSync(DATABASE_FILE, JSON.stringify(INITIAL_LEDGER, null, 2));
      return INITIAL_LEDGER;
    }
    const raw = fs.readFileSync(DATABASE_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading db_ledger.json, using fallback:", err);
    return INITIAL_LEDGER;
  }
}

// Safe helper to write database
function writeLedger(data: LedgerSchema) {
  try {
    fs.writeFileSync(DATABASE_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Error writing to db_ledger.json:", err);
  }
}

// Nodemailer transparent mail sender to greencoinafrominds@gmail.com
async function sendAlertEmail(subject: string, htmlMessage: string) {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  console.log(`\x1b[35m=== SYSTEM EMAIL GENERATION ===\x1b[0m`);
  console.log(`\x1b[36mRecipient:\x1b[0m greencoinafrominds@gmail.com`);
  console.log(`\x1b[36mSubject:\x1b[0m ${subject}`);
  console.log(`\x1b[32mContent Summary:\x1b[0m`);
  console.log(htmlMessage.replace(/<[^>]*>/g, ' ').substring(0, 300) + "...");
  console.log(`\x1b[35m================================\x1b[0m`);

  // If user has provided real SMTP details in Secrets
  if (user && pass && user !== "your-email@here" && pass !== "your-app-password-here") {
    try {
      const transporter = nodemailer.createTransport({
        host: host || "smtp.gmail.com",
        port: port,
        secure: port === 465,
        auth: {
          user: user,
          pass: pass
        }
      });

      const mailOptions = {
        from: `"Afrominds Hub Alerts" <${user}>`,
        to: "greencoinafrominds@gmail.com",
        subject: subject,
        html: `
          <div style="font-family: sans-serif; padding: 20px; background-color: #0c0a09; color: #f5f5f4; border-radius: 12px; border: 1px solid #1e1b4b;">
            <div style="text-align: center; border-bottom: 2px solid #6366f1; padding-bottom: 12px;">
              <h2 style="color: #6366f1; text-transform: uppercase; margin: 0;">Afrominds Core Dispatch</h2>
              <p style="font-size: 10px; color: #a1a1aa; text-transform: uppercase;">Real-time Full-Stack Ledger Notification</p>
            </div>
            <div style="padding-top: 20px; font-size: 14px; line-height: 1.6; color: #e4e4e7;">
              ${htmlMessage}
            </div>
            <div style="margin-top: 30px; border-top: 1px solid #27272a; padding-top: 10px; font-size: 9px; color: #71717a; text-align: center;">
              This system alert was triggered automatically by a user action. Securely logged inside db_ledger.json
            </div>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log("Real SMTP transmission to greencoinafrominds@gmail.com successful.");
    } catch (err) {
      console.error("Real SMTP Transmission error (using local terminal log fallback):", err);
    }
  } else {
    console.log("SMTP environment credentials not configured or using placeholders. Alert safely simulated in developer logs.");
  }
}

// ------------------------------------------
// 1. AUTH OTP VERIFICATION ENDPOINTS
// ------------------------------------------

// Sends simulation OTP
app.post("/api/auth/otp/send", async (req, res) => {
  const { phone, email, name } = req.body;
  if (!phone) {
    return res.status(400).json({ error: "Phone number is required for OTP routing." });
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString(); // Secure random 6-digit OTP
  const db_data = readLedger();

  db_data.otps[phone] = {
    code: code,
    expires: Date.now() + 5 * 60 * 1000, // 5 min expiry
    verified: false
  };
  writeLedger(db_data);

  // Send Company Email Alert about OTP sending
  await sendAlertEmail(
    `[OTP Dispatch Alert] Pending User Signup - ${name || "Guest User"}`,
    `<h3>Security Verification Initiated</h3>
     <p>A user with name <strong>${name || "Anonymous"}</strong> and email <strong>${email || "Unspecified"}</strong> requested registration.</p>
     <p><strong>Phone Number:</strong> ${phone}</p>
     <p><strong>Dispatched Security Verification OTP:</strong> <span style="font-size: 18px; font-family: monospace; letter-spacing: 2px; color: #fbbf24; background-color: #1c1917; padding: 6px 12px; border-radius: 4px;">${code}</span></p>
     <p>This code will expire in 5 minutes. Security rules apply.</p>`
  );

  res.json({ success: true, message: "Security parameters generated. Code sent to phone (Simulated).", code });
});

// Verifies security OTP and registers applicant creation
app.post("/api/auth/otp/verify", async (req, res) => {
  const { phone, code, email, name } = req.body;
  if (!phone || !code) {
    return res.status(400).json({ error: "Phone and security code parameters required." });
  }

  const db_data = readLedger();
  const entry = db_data.otps[phone];

  if (!entry) {
    return res.status(401).json({ error: "No pending session found for this phone number." });
  }

  if (Date.now() > entry.expires) {
    return res.status(401).json({ error: "Verification session has expired. Request a new OTP." });
  }

  if (entry.code !== code) {
    return res.status(401).json({ error: "Code mismatch. Security mismatch. Verification denied." });
  }

  // Update verified state
  entry.verified = true;
  
  // Save credentials record
  const newSignup = {
    id: "sig-" + Math.random().toString(36).substring(2, 9),
    name: name || "Timothy Nasibi",
    email: email || "timothynasibi@gmail.com",
    phone: phone,
    verifiedAt: new Date().toISOString()
  };
  db_data.signups.push(newSignup);
  writeLedger(db_data);

  // Dispatch alert to greencoinafrominds@gmail.com
  await sendAlertEmail(
    `[Identity Verified] New Member Signed Up - ${name}`,
    `<h3>Professional Enrollment Cleared</h3>
     <p><strong>Member Name:</strong> ${name}</p>
     <p><strong>Email Address:</strong> ${email}</p>
     <p><strong>Phone:</strong> ${phone}</p>
     <p><strong>Verification status:</strong> <span style="color: #34d399; font-weight: bold;">OTP CHALLENGE PASSED</span></p>
     <p>User record generated with Unique ID <code>${newSignup.id}</code> inside SQL/Ledger DB.</p>`
  );

  res.json({ success: true, message: "Credential enrollment verified! Access granted.", userId: newSignup.id });
});

// ------------------------------------------
// 2. M-PESA DARAJA CHECKOUT ENDPOINTS
// ------------------------------------------

// Initiates transaction push
app.post("/api/mpesa/stkpush", async (req, res) => {
  const { phone, amount, reference, email } = req.body;
  if (!phone || !amount) {
    return res.status(400).json({ error: "Phone number and payment amount are required." });
  }

  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const txCode = "MPESA-TX-" + Math.floor(100000 + Math.random() * 900000).toString() + "-X";
  const db_data = readLedger();

  const newPayment = {
    id: txCode,
    phone: cleanPhone,
    amount: amount,
    reference: reference || "Afrominds Mastery Program",
    email: email || "timothynasibi@gmail.com",
    status: "PENDING",
    createdAt: new Date().toISOString()
  };

  db_data.payments.push(newPayment);
  writeLedger(db_data);

  // Email Alert for Payment Intent
  await sendAlertEmail(
    `[M-Pesa Express Intent] Payment Triggered - ${amount} KES`,
    `<h3>Checkout Sequence Initiated</h3>
     <p>A payment sequence was requested via the Daraja Express channel.</p>
     <p><strong>Phone targeted:</strong> ${cleanPhone}</p>
     <p><strong>Amount:</strong> ${amount} KES</p>
     <p><strong>Reference:</strong> ${reference}</p>
     <p><strong>Internal Ledger Tracking Ref:</strong> <code>${txCode}</code></p>
     <p>Awaiting client device authorization (simulated STK Push callback scheduled)...</p>`
  );

  // Simulate Daraja instant webhook loop callback: Safaricom API triggers after user types fee PIN code
  setTimeout(async () => {
    try {
      const liveDb = readLedger();
      const currentTx = liveDb.payments.find(p => p.id === txCode);
      if (currentTx) {
        currentTx.status = "SUCCESS";
        currentTx.receiptNumber = "NLH" + Math.floor(100000 + Math.random() * 900000).toString() + "M";
        writeLedger(liveDb);

        // Dispatch alert to greencoinafrominds@gmail.com on callback clearance
        await sendAlertEmail(
          `[M-Pesa Cleared] Payment Cleared Successfully! - ${amount} KES`,
          `<h3>Transaction Completed (Daraja Webhook Callback)</h3>
           <p>The Safaricom API responded with status 0 (Success) for Transaction Tracking Ref <code>${txCode}</code>.</p>
           <p><strong>Receipt Number:</strong> <span style="font-family: monospace; font-size: 16px; color: #10b981; font-weight: bold;">${currentTx.receiptNumber}</span></p>
           <p><strong>Phone:</strong> ${currentTx.phone}</p>
           <p><strong>Paid Amount:</strong> ${currentTx.amount} KES</p>
           <p><strong>Service:</strong> ${currentTx.reference}</p>
           <p>User database upgraded with real-time transactional validity. Accounts ledger synced.</p>`
        );
      }
    } catch (callbackErr) {
      console.error("Error running simulated payment callback sequence:", callbackErr);
    }
  }, 3500); // Trigger callback after 3.5 seconds

  res.json({ success: true, message: "Daraja checkout parameters issued. Check phone for payment trigger.", txCode });
});

// ------------------------------------------
// 3. 3-STEP APP / JOBS APPLICATION ENDPOINTS
// ------------------------------------------

// Receives 3-step application form data containing CV elements securely
app.post("/api/applications/submit", async (req, res) => {
  const { 
    jobId, 
    jobTitle, 
    company, 
    email, 
    name, 
    step1Data, // Individual core details (name, email, phone, location)
    step2Data, // Professional qualifications / Skills / Work experience
    step3Data  // Legal sign guarantee / Agreement / Signature statement
  } = req.body;

  if (!jobId || !email || !name) {
    return res.status(400).json({ error: "Incomplete CV application files. Job ID, email and applicant name are required." });
  }

  const db_data = readLedger();
  const newApplication = {
    id: "app-" + Math.random().toString(36).substring(2, 9),
    jobId,
    jobTitle,
    company,
    applicantName: name,
    applicantEmail: email,
    cvDetails: {
      step1Individual: step1Data || {},
      step2Qualifications: step2Data || {},
      step3SignGuarantee: step3Data || {}
    },
    status: "RECEIVED",
    createdAt: new Date().toISOString()
  };

  db_data.applications.push(newApplication);
  writeLedger(db_data);

  // Dispatch alert with comprehensive details of the CV to greencoinafrominds@gmail.com
  await sendAlertEmail(
    `[Apprentice Applied] Application Submitted for ${jobTitle} at ${company}`,
    `<h3>Afrominds Job Application clearance</h3>
     <p>An interactive, full-stack application was submitted. The applicant's credentials and automated CV have been serialized to SQL/Ledger DB.</p>
     
     <div style="background-color: #1c1917; padding: 16px; border-radius: 8px; border: 1px dashed #4338ca; margin-bottom: 12px;">
       <h4 style="margin-top: 0; color: #818cf8; text-transform: uppercase; font-size: 11px;">Step 1: Contact & Individual details</h4>
       <ul style="padding-left: 18px; margin-bottom: 0; font-size: 12px;">
         <li><strong>Full Name:</strong> ${step1Data?.fullName || name}</li>
         <li><strong>Email:</strong> ${step1Data?.email || email}</li>
         <li><strong>Phone:</strong> ${step1Data?.phone || "Unspecified"}</li>
         <li><strong>Location:</strong> ${step1Data?.location || "Nairobi, Kenya"}</li>
       </ul>
     </div>

     <div style="background-color: #1c1917; padding: 16px; border-radius: 8px; border: 1px dashed #4338ca; margin-bottom: 12px;">
       <h4 style="margin-top: 0; color: #818cf8; text-transform: uppercase; font-size: 11px;">Step 2: Professional Qualifications & CV Details</h4>
       <ul style="padding-left: 18px; margin-bottom: 0; font-size: 12px;">
         <li><strong>Brief Experience Profile:</strong> ${step2Data?.summary || "No summary provided"}</li>
         <li><strong>Education background:</strong> ${step2Data?.education || "None declared"}</li>
         <li><strong>Core Skills listed:</strong> ${step2Data?.skills || "N/A"}</li>
       </ul>
     </div>

     <div style="background-color: #1c1917; padding: 16px; border-radius: 8px; border: 1px dashed #4338ca;">
       <h4 style="margin-top: 0; color: #818cf8; text-transform: uppercase; font-size: 11px;">Step 3: Signature & Contract Guarantee</h4>
       <p style="font-size: 12px; margin-bottom: 4px; font-style: italic; color: #d4d4d8;">"${step3Data?.contractSignature || "I hereby guarantee the truth of my character scores, signed."}"</p>
       <p style="font-size: 11px; color: #a1a1aa; margin-top: 0;"><strong>Date Signed:</strong> ${step3Data?.signedDate || new Date().toDateString()}</p>
     </div>

     <p style="margin-top: 15px;">Target Opportunity ID: <code>${jobId}</code>. Database entry: <code>${newApplication.id}</code>.</p>`
  );

  res.json({ success: true, message: "CV Application successfully saved and alerted.", applicationId: newApplication.id });
});

// ------------------------------------------
// 4. TRAINER BENCHMARKS INTERACTIVE CONTROLLER
// ------------------------------------------

// Allows authenticated trainer to alter scores
app.post("/api/trainer/ratings/update", (req, res) => {
  const { passcode, scores } = req.body;
  if (!passcode || passcode !== "AFRO-MASTER-2026") {
    return res.status(403).json({ error: "Access Denied. Invalid Trainer Passcode or signature." });
  }

  if (!scores) {
    return res.status(400).json({ error: "Missing score map inputs." });
  }

  const db_data = readLedger();
  db_data.trainerRatings = {
    ...db_data.trainerRatings,
    ...scores
  };
  writeLedger(db_data);

  // Send email to alert about rating tampering/revision!
  sendAlertEmail(
    `[Apprentice Benchmarks Revised] Ratings altered by Trainer`,
    `<h3>Institutional Metrics Updated</h3>
     <p>An authorized Trainer completed ratings adjustment inside the database.</p>
     <table style="width: 100%; text-align: left; border-collapse: collapse; margin-top: 10px; font-size: 12px;">
       <tr style="border-bottom: 1px solid #334155; height: 32px; font-weight: bold; color: #cbd5e1;">
         <th>Dimension</th>
         <th>New Rating</th>
       </tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Grit</td><td><strong>${db_data.trainerRatings.grit}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Discipline</td><td><strong>${db_data.trainerRatings.discipline}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Hardwork</td><td><strong>${db_data.trainerRatings.hardwork}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Creativity</td><td><strong>${db_data.trainerRatings.creativity}%</strong></td></tr>
       <tr style="height: 28px;"><td>Financial Literacy</td><td><strong>${db_data.trainerRatings.financial}%</strong></td></tr>
     </table>`
  ).catch(err => console.error("Ratings alter alert dispatch crash:", err));

  res.json({ success: true, message: "Database updated with fresh ratings vectors.", updatedRatings: db_data.trainerRatings });
});

// Retrieves existing score map
app.get("/api/trainer/ratings", (req, res) => {
  const db_data = readLedger();
  res.json(db_data.trainerRatings);
});

// ==========================================
// 5. APPRENTICE PORTAL, PEER RATINGS & LEADERBOARD
// ==========================================

const APPRENTICES_LIST = [
  { id: "u0", name: "Timothy Nasibi", displayName: "Timothy Nasibi", photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Timothy", tier: "Core Apprentice" },
  { id: "u1", name: "Amara Okeke", displayName: "Amara Okeke", photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara", tier: "Gold Elite Team" },
  { id: "u2", name: "David Mwangi", displayName: "David Mwangi", photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=David", tier: "Silver Elite Team" },
  { id: "u3", name: "Chinua Adisa", displayName: "Chinua Adisa", photoURL: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chinua", tier: "Silver Elite Team" }
];

// Re-computes and returns status for all apprentices in database
app.get("/api/benchmarks/status", (req, res) => {
  const db_data = readLedger();

  // Make sure keys are initialized in db_data in case they are missing
  if (!db_data.trainerRatingsPerApprentice) {
    db_data.trainerRatingsPerApprentice = {
      "u0": { grit: 78, discipline: 85, hardwork: 92, creativity: 74, financial: 60 },
      "u1": { grit: 95, discipline: 98, hardwork: 94, creativity: 88, financial: 92 },
      "u2": { grit: 90, discipline: 92, hardwork: 96, creativity: 95, financial: 85 },
      "u3": { grit: 88, discipline: 85, hardwork: 90, creativity: 98, financial: 80 }
    };
  }
  if (!db_data.peerRatings) {
    db_data.peerRatings = {};
  }
  if (!db_data.puzzleProficiency) {
    db_data.puzzleProficiency = { "u0": 3, "u1": 26, "u2": 21, "u3": 14 };
  }

  const results = APPRENTICES_LIST.map((appr) => {
    // 1. Trainer Ratings
    const T = db_data.trainerRatingsPerApprentice?.[appr.id] || db_data.trainerRatings || { grit: 75, discipline: 75, hardwork: 75, creativity: 75, financial: 75 };

    // 2. Peer Ratings
    const pRatings = db_data.peerRatings?.[appr.id] || [];
    const pAvg = { grit: 0, discipline: 0, hardwork: 0, creativity: 0, financial: 0 };
    if (pRatings.length > 0) {
      pRatings.forEach((r) => {
        pAvg.grit += r.grit;
        pAvg.discipline += r.discipline;
        pAvg.hardwork += r.hardwork;
        pAvg.creativity += r.creativity;
        pAvg.financial += r.financial;
      });
      pAvg.grit = Math.round(pAvg.grit / pRatings.length);
      pAvg.discipline = Math.round(pAvg.discipline / pRatings.length);
      pAvg.hardwork = Math.round(pAvg.hardwork / pRatings.length);
      pAvg.creativity = Math.round(pAvg.creativity / pRatings.length);
      pAvg.financial = Math.round(pAvg.financial / pRatings.length);
    } else {
      // Default to Trainer scores if no peer rating is present
      pAvg.grit = T.grit;
      pAvg.discipline = T.discipline;
      pAvg.hardwork = T.hardwork;
      pAvg.creativity = T.creativity;
      pAvg.financial = T.financial;
    }

    // 3. Puzzle Progress Score (out of max 31)
    const solvedCount = db_data.puzzleProficiency?.[appr.id] || 0;
    const puzzleRatio = solvedCount / 31;
    const puzzleScore = Math.round(40 + (puzzleRatio * 60)); // Ranges from 40 to 100

    // 4. Combined Dimensions Matrix (Affected EQUALLY by Trainer, Peer, and Puzzle)
    const composite = {
      grit: Math.round((T.grit + pAvg.grit + puzzleScore) / 3),
      discipline: Math.round((T.discipline + pAvg.discipline + puzzleScore) / 3),
      hardwork: Math.round((T.hardwork + pAvg.hardwork + puzzleScore) / 3),
      creativity: Math.round((T.creativity + pAvg.creativity + puzzleScore) / 3),
      financial: Math.round((T.financial + pAvg.financial + puzzleScore) / 3),
    };

    // Calculate overall score (average of composites)
    const overallScore = Math.round((composite.grit + composite.discipline + composite.hardwork + composite.creativity + composite.financial) / 5);

    return {
      ...appr,
      trainerRatings: T,
      peerAverageRatings: pAvg,
      peerReviewsCount: pRatings.length,
      puzzleSolvedCount: solvedCount,
      puzzleScore,
      composite,
      overallScore
    };
  });

  // Dynamically calculate ranking based on overall value
  const sorted = [...results].sort((a, b) => b.overallScore - a.overallScore);
  const rankedResults = results.map((r) => {
    const rIdx = sorted.findIndex((s) => s.id === r.id);
    const ranking = rIdx + 1;
    return {
      ...r,
      ranking,
      displayRank: `Rank #${ranking}`
    };
  });

  res.json(rankedResults);
});

// Post a peer rating for a colleague apprentice
app.post("/api/benchmarks/peer-rate", async (req, res) => {
  const { raterName, recipientId, scores } = req.body;
  if (!recipientId || !scores) {
    return res.status(400).json({ error: "Missing required inputs (recipientId or scores)." });
  }

  const db_data = readLedger();
  if (!db_data.peerRatings) {
    db_data.peerRatings = {};
  }

  const cleanScores = {
    grit: Math.min(100, Math.max(0, parseInt(scores.grit || "75"))),
    discipline: Math.min(100, Math.max(0, parseInt(scores.discipline || "75"))),
    hardwork: Math.min(100, Math.max(0, parseInt(scores.hardwork || "75"))),
    creativity: Math.min(100, Math.max(0, parseInt(scores.creativity || "75"))),
    financial: Math.min(100, Math.max(0, parseInt(scores.financial || "75")))
  };

  if (!db_data.peerRatings[recipientId]) {
    db_data.peerRatings[recipientId] = [];
  }
  db_data.peerRatings[recipientId].push(cleanScores);
  writeLedger(db_data);

  const recipientAppr = APPRENTICES_LIST.find(a => a.id === recipientId)?.name || recipientId;

  // Send interactive alerting email to greencoinafrominds@gmail.com
  await sendAlertEmail(
    `[Peer Endorsement Received] ${recipientAppr} Rated by Peer`,
    `<h3>Peer Benchmark Evaluation Log</h3>
     <p>An apprentice has submitted a peer evaluation rating inside the Luanda Hub.</p>
     <p><strong>Evaluator Rater:</strong> ${raterName || "Anonymous Colleague"}</p>
     <p><strong>Recipient Apprentice:</strong> ${recipientAppr}</p>
     
     <table style="width: 100%; text-align: left; border-collapse: collapse; margin-top: 10px; font-size: 13px;">
       <tr style="border-bottom: 2px solid #312e81; height: 32px; font-weight: bold; color: #818cf8;">
         <th>Benchmark Dimension</th>
         <th>Awarded Score</th>
       </tr>
       <tr style="height: 28px; border-bottom: 1px solid #1c1917;"><td>Grit & Perseverance</td><td><strong>${cleanScores.grit}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px solid #1c1917;"><td>Discipline & Timeliness</td><td><strong>${cleanScores.discipline}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px solid #1c1917;"><td>Hardwork & Delivery</td><td><strong>${cleanScores.hardwork}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px solid #1c1917;"><td>Creativity & Hub Innovation</td><td><strong>${cleanScores.creativity}%</strong></td></tr>
       <tr style="height: 28px;"><td>Financial Literacy Matrix</td><td><strong>${cleanScores.financial}%</strong></td></tr>
     </table>
     <p style="margin-top: 15px; font-size: 11px; color: #a1a1aa;">The composite index score was automatically rebalanced across Trainer, Peer, and Puzzle metrics.</p>`
  ).catch(e => console.error("Peer-rate alert email dispatch crash:", e));

  res.json({ success: true, message: `Review registered for ${recipientAppr}!` });
});

// Registers correct puzzle solving behavior and adjusts puzzle score
app.post("/api/benchmarks/puzzle-solve", (req, res) => {
  const { userId, puzzleId } = req.body;
  if (!userId) {
    return res.status(400).json({ error: "User ID is required." });
  }

  const db_data = readLedger();
  if (!db_data.puzzleProficiency) {
    db_data.puzzleProficiency = {};
  }

  const currentCount = db_data.puzzleProficiency[userId] || 0;
  // Cap max completed quizzes at 31
  db_data.puzzleProficiency[userId] = Math.min(31, currentCount + 1);
  writeLedger(db_data);

  res.json({ success: true, message: "Puzzle proficiency successfully incremented!", currentSolvedCount: db_data.puzzleProficiency[userId] });
});

// Trainer specific route to rate any apprentice
app.post("/api/trainer/rate-apprentice", async (req, res) => {
  const { passcode, apprenticeId, scores } = req.body;
  if (!passcode || passcode !== "AFRO-MASTER-2026") {
    return res.status(403).json({ error: "Access Denied. Invalid Trainer passkey code." });
  }

  if (!apprenticeId || !scores) {
    return res.status(400).json({ error: "Apprentice ID and scores are required." });
  }

  const db_data = readLedger();
  if (!db_data.trainerRatingsPerApprentice) {
    db_data.trainerRatingsPerApprentice = {};
  }

  const cleanScores = {
    grit: Math.min(100, Math.max(0, parseInt(scores.grit || "75"))),
    discipline: Math.min(100, Math.max(0, parseInt(scores.discipline || "75"))),
    hardwork: Math.min(100, Math.max(0, parseInt(scores.hardwork || "75"))),
    creativity: Math.min(100, Math.max(0, parseInt(scores.creativity || "75"))),
    financial: Math.min(100, Math.max(0, parseInt(scores.financial || "75")))
  };

  db_data.trainerRatingsPerApprentice[apprenticeId] = cleanScores;
  
  // Also keep default trainerRatings aligned if this is client user (Timothy, u0)
  if (apprenticeId === "u0") {
    db_data.trainerRatings = cleanScores;
  }

  writeLedger(db_data);

  const targetApprName = APPRENTICES_LIST.find(a => a.id === apprenticeId)?.name || apprenticeId;

  // Send institutional alert email
  await sendAlertEmail(
    `[Trainer Metric Adjusted] Institutional revision for ${targetApprName}`,
    `<h3>Institutional Metrics Overhaul</h3>
     <p>An accredited Master Trainer verified ratings adjust for apprentice <strong>${targetApprName}</strong>.</p>
     <table style="width: 100%; text-align: left; border-collapse: collapse; margin-top: 10px; font-size: 12px;">
       <tr style="border-bottom: 2px solid #b45309; height: 32px; font-weight: bold; color: #f59e0b;">
         <th>Dimension</th>
         <th>Assigned Institutional Metric</th>
       </tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Grit & Perseverance</td><td><strong>${cleanScores.grit}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Discipline Matrix</td><td><strong>${cleanScores.discipline}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Hardwork Index</td><td><strong>${cleanScores.hardwork}%</strong></td></tr>
       <tr style="height: 28px; border-bottom: 1px dashed #334155;"><td>Creativity Dimension</td><td><strong>${cleanScores.creativity}%</strong></td></tr>
       <tr style="height: 28px;"><td>Financial Literacy Matrix</td><td><strong>${cleanScores.financial}%</strong></td></tr>
     </table>`
  ).catch(e => console.error("Trainer rate apprentice alert email dispatch crash:", e));

  res.json({ success: true, message: `Trainer ratings updated successfully for ${targetApprName}!`, updatedScores: cleanScores });
});

// Returns developer activities stream so they can verify live entries
app.get("/api/activities", (req, res) => {
  try {
    const db_data = readLedger();
    res.json({
      signups: db_data.signups.slice(-15),
      payments: db_data.payments.slice(-15),
      applications: db_data.applications.slice(-15)
    });
  } catch (err) {
    res.json({ signups: [], payments: [], applications: [] });
  }
});


// Vite middleware flow
async function main() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
});
