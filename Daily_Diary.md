# DAILY TRAINING DIARY

**CYBER SECURITY: RustScan-Based Network Port Scanner**

Name: Shamsher Singh (CRN 2415264 | URN 2435165)  
Company: Novem Controls  
Training Duration: 1 July 2026 – 30 July 2026  
Technology: RustScan, Nmap, HTML, CSS, JavaScript

---

## DAY 1 – 1 JULY 2026 (WED)

**Internship Orientation and Introduction to Cyber Security**

**Introduction:** Introduction to the internship at Novem Controls and to the basics of cyber security.

**Learning Objectives:**

- Understand the aim of the training.
- Learn basic cyber security terms.

**Topics Covered:**

1. Overview of the four-week programme.
2. CIA triad: confidentiality, integrity, availability.
3. Common threats to networked systems.
4. Ethical and legal rules for scanning.

**Practical Activity:** Discussed why scanning is allowed only on systems we own or have permission to test.

**Conclusion:** Understood the scope of the training and the ethics of security testing.

---

## DAY 2 – 2 JULY 2026 (THU)

**TCP/IP Model and Network Layers**

**Introduction:** Study of how data travels across a network using the TCP/IP model.

**Learning Objectives:**

- Understand the TCP/IP layers.
- Learn what each layer does.

**Topics Covered:**

1. Application, transport, internet and link layers.
2. Packets and protocols.
3. Client-server communication.

**Practical Activity:** Drew the layer model and matched common protocols to each layer.

**Conclusion:** Learned how the TCP/IP model organises network communication.

---

## DAY 3 – 3 JULY 2026 (FRI)

**IP Addressing**

**Introduction:** Session on how devices are identified on a network.

**Learning Objectives:**

- Understand IPv4 addresses.
- Know private and public ranges.

**Topics Covered:**

1. IPv4 address structure.
2. Private and public addresses.
3. Subnet basics.
4. Localhost and loopback.

**Practical Activity:** Identified the IP address of the practice machine and tested connectivity with ping.

**Conclusion:** Understood how IP addresses identify hosts on a network.

---

## DAY 4 – 6 JULY 2026 (MON)

**TCP, UDP and Port Numbers**

**Introduction:** Session on transport protocols and ports.

**Learning Objectives:**

- Compare TCP and UDP.
- Understand port numbers.

**Topics Covered:**

1. TCP three-way handshake.
2. UDP and connectionless transfer.
3. Port ranges defined by IANA (well-known, registered, dynamic).
4. Port states: open, closed, filtered.

**Practical Activity:** Listed ports used by common services and grouped them by range.

**Conclusion:** Learned why ports matter when checking which services a system exposes.

---

## DAY 5 – 7 JULY 2026 (TUE)

**Common Services and Their Risks**

**Introduction:** Study of services that run on well-known ports and the risks of exposing them.

**Learning Objectives:**

- Recognise common services.
- Understand why some ports are riskier.

**Topics Covered:**

1. Services such as SSH, HTTP, HTTPS, FTP, Telnet and databases.
2. Why unencrypted or remote-access services are risky.
3. Idea of risk levels for ports.

**Practical Activity:** Prepared a table of common ports, their services and a risk note for each.

**Conclusion:** Understood how service exposure creates security risk.

---

## DAY 6 – 8 JULY 2026 (WED)

**Introduction to Port Scanning**

**Introduction:** Introduction to port scanning and its role in security assessment.

**Learning Objectives:**

- Understand what a port scan does.
- Learn scan techniques.

**Topics Covered:**

1. Purpose of port scanning.
2. TCP connect and SYN scans.
3. Reading open, closed and filtered results.

**Practical Activity:** Reviewed sample scan output and explained each result.

**Conclusion:** Learned the basic techniques used to find open ports.

---

## DAY 7 – 9 JULY 2026 (THU)

**Installing and Using Nmap**

**Introduction:** Hands-on session with Nmap.

**Learning Objectives:**

- Install Nmap.
- Run basic scans.

**Topics Covered:**

1. Nmap installation.
2. Target and port range options.
3. Service detection.
4. Reading Nmap output.

**Practical Activity:** Scanned a permitted practice target with Nmap and noted the open ports.

**Conclusion:** Gained practical experience with Nmap.

---

## DAY 8 – 10 JULY 2026 (FRI)

**Introduction to RustScan**

**Introduction:** Session on RustScan, a fast port scanner written in Rust.

**Learning Objectives:**

- Understand how RustScan differs from Nmap.
- Learn its basic options.

**Topics Covered:**

1. Features and speed of RustScan.
2. Installation.
3. Target, port range and thread options.

**Practical Activity:** Installed RustScan and ran a scan on a permitted practice target.

**Conclusion:** Understood why RustScan is useful for fast port discovery.

---

## DAY 9 – 13 JULY 2026 (MON)

**RustScan Options and Output**

**Introduction:** Deeper practice with RustScan options.

**Learning Objectives:**

- Use different options.
- Interpret the results.

**Topics Covered:**

1. Port range selection.
2. Controlling speed with threads.
3. Reading RustScan output.
4. Comparing results with Nmap.

**Practical Activity:** Ran scans with different ranges and thread values and compared the time taken.

**Conclusion:** Learned how options change scan speed and coverage.

---

## DAY 10 – 14 JULY 2026 (TUE)

**Planning the Port Scanner Project**

**Introduction:** Planning of the web-based port scanner project.

**Learning Objectives:**

- Define project aims.
- Plan modules.

**Topics Covered:**

1. Project objectives.
2. Modules: login, scanner, history, port reference.
3. Layered architecture of the application.

**Practical Activity:** Sketched the screens and the application flow on paper.

**Conclusion:** Prepared a clear plan for the project.

---

## DAY 11 – 15 JULY 2026 (WED)

**HTML Structure of the Application**

**Introduction:** Started building the application pages.

**Learning Objectives:**

- Create the HTML structure.
- Plan page sections.

**Topics Covered:**

1. Login, registration and dashboard sections.
2. Forms, inputs and buttons.
3. Sidebar and tab layout.

**Practical Activity:** Wrote the HTML for the authentication pages and the dashboard.

**Conclusion:** Completed the basic page structure.

---

## DAY 12 – 16 JULY 2026 (THU)

**CSS Styling and Dark Theme**

**Introduction:** Styling of the application.

**Learning Objectives:**

- Apply a consistent theme.
- Make the layout responsive.

**Topics Covered:**

1. Dark terminal-style theme.
2. Flexbox layouts.
3. Colours for risk levels.
4. Responsive rules for small screens.

**Practical Activity:** Styled the login pages, sidebar and scan controls.

**Conclusion:** Learned how CSS gives the application a clear look.

---

## DAY 13 – 17 JULY 2026 (FRI)

**JavaScript Page Navigation**

**Introduction:** Added basic JavaScript behaviour.

**Learning Objectives:**

- Switch between pages.
- Handle events.

**Topics Covered:**

1. Showing and hiding pages.
2. Tab switching in the dashboard.
3. Event listeners.

**Practical Activity:** Implemented navigation between login, registration and dashboard.

**Conclusion:** Understood how JavaScript controls the interface.

---

## DAY 14 – 20 JULY 2026 (MON)

**Registration and Login**

**Introduction:** Built user registration and login.

**Learning Objectives:**

- Validate input.
- Store user data.

**Topics Covered:**

1. Form validation.
2. Saving users in browser localStorage.
3. Login checks and error messages.

**Practical Activity:** Tested registration and login with valid and invalid inputs.

**Conclusion:** Completed the registration and login modules.

---

## DAY 15 – 21 JULY 2026 (TUE)

**OTP-Based Password Recovery**

**Introduction:** Built the password reset flow.

**Learning Objectives:**

- Understand OTP verification.
- Build a multi-step form.

**Topics Covered:**

1. Steps of password recovery.
2. OTP input boxes.
3. Setting a new password.

**Practical Activity:** Tested the full password recovery flow.

**Conclusion:** Learned how OTP verification adds a step of security.

---

## DAY 16 – 22 JULY 2026 (WED)

**Authentication Review and Fixes**

**Introduction:** Reviewed and fixed the authentication modules.

**Learning Objectives:**

- Find errors.
- Improve messages.

**Topics Covered:**

1. Show and hide password.
2. Remember-me option.
3. Fixing validation bugs.

**Practical Activity:** Retested every authentication screen.

**Conclusion:** Authentication module working as planned.

---

## DAY 17 – 23 JULY 2026 (THU)

**Scanner Dashboard**

**Introduction:** Built the scanner screen.

**Learning Objectives:**

- Create scan controls.
- Show a live log.

**Topics Covered:**

1. Target, port range, scan type and threads inputs.
2. Progress bar.
3. Terminal-style output panel.

**Practical Activity:** Built the scan form and the output panel.

**Conclusion:** Completed the scanner interface.

---

## DAY 18 – 24 JULY 2026 (FRI)

**Scan Logic and Results**

**Introduction:** Added the scanning workflow.

**Learning Objectives:**

- Run a scan from the interface.
- List open ports.

**Topics Covered:**

1. Scan flow and progress updates.
2. Open ports table.
3. Statistics bar.

**Practical Activity:** Ran sample scans and checked the displayed results.

**Conclusion:** The scanner screen now shows ports and statistics.

---

## DAY 19 – 27 JULY 2026 (MON)

**Port Risk Classification**

**Introduction:** Added risk levels for ports.

**Learning Objectives:**

- Classify ports.
- Summarise risk.

**Topics Covered:**

1. Port database of 34 well-known ports.
2. Four risk levels.
3. Risk summary after each scan.

**Practical Activity:** Matched scan results with the port database and checked the labels.

**Conclusion:** Learned how to turn scan output into a risk view.

---

## DAY 20 – 28 JULY 2026 (TUE)

**Scan History and Port Reference**

**Introduction:** Added the History and Port Reference tabs.

**Learning Objectives:**

- Store past scans.
- Search the port list.

**Topics Covered:**

1. Saving scans in localStorage.
2. History cards.
3. Searchable port reference table.

**Practical Activity:** Checked that every scan was saved and the search worked.

**Conclusion:** Completed all three dashboard tabs.

---

## DAY 21 – 29 JULY 2026 (WED)

**Testing and Bug Fixing**

**Introduction:** Tested the whole application.

**Learning Objectives:**

- Test every module.
- Fix errors.

**Topics Covered:**

1. Input validation tests.
2. Testing scans with different ranges.
3. Layout checks on small screens.

**Practical Activity:** Logged test results and fixed the errors found.

**Conclusion:** The application worked reliably in testing.

---

## DAY 22 – 30 JULY 2026 (THU)

**Report Writing and Final Review**

**Introduction:** Final review of the project and report.

**Learning Objectives:**

- Prepare the report.
- Revise the training.

**Topics Covered:**

1. Writing the training report.
2. Reviewing the project.
3. Uploading the project to GitHub.

**Practical Activity:** Finished the report and a final run of the project.

**Conclusion:** Successfully completed the four-week training on port scanning and the RustScan-based project.

---

## OVERALL TRAINING CONCLUSION

During the four weeks I learned networking fundamentals, TCP and UDP, port scanning with Nmap and RustScan, and built a web-based port scanner with authentication, risk classification and scan history.
