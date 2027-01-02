import { Boxes, ClipboardCheck, CalendarClock, Wrench, TriangleAlert, ChartColumn, ShieldCheck, History, Factory, Zap, Fuel, Pickaxe, Truck, Camera, Video, Brain, Server, Cpu, type LucideIcon } from "lucide-react";
export const nav = ["Features","About","Demo","Use Cases","Technology","Pricing","Team","Testimonials","Contact"];
export const logos = ["Manufacturing","Power & Utilities","Oil & Gas","Mining","Logistics","Water Treatment"];
export const stats = [["12,000+","assets in a single registry"],["3 clicks","from asset to full inspection history"],["1 record","per failure, cause and fix"],["4 roles","with scoped permissions"]];
export const features: {t:string;d:string;i:LucideIcon}[] = [
 {t:"Asset management",d:"Register equipment with unique IDs, specifications, location, owner and status, grouped by facility, line and category.",i:Boxes},
 {t:"Inspections and condition records",d:"Log observations, measurement values and severity for every inspection, with the full history kept per asset.",i:ClipboardCheck},
 {t:"Preventive maintenance",d:"Schedule recurring maintenance and see what is due, upcoming and overdue at a glance.",i:CalendarClock},
 {t:"Corrective work orders",d:"Create work orders from findings, assign personnel and track them to completion.",i:Wrench},
 {t:"Failure tracking",d:"Record failures with severity, cause and resolution so recurring problems become visible.",i:TriangleAlert},
 {t:"Dashboards and reports",d:"Condition summaries, overdue maintenance and unresolved failures, plus asset-level and date-based reports.",i:ChartColumn},
 {t:"Role-based access",d:"Give managers, engineers and operators the access their job needs, and nothing more.",i:ShieldCheck},
 {t:"Activity history",d:"Every change to a record is logged with who made it and when.",i:History}];
export const steps = [["Register assets","Add equipment with specifications, location and ownership."],["Record inspections","Capture observations, measurements and severity."],["Schedule and fix","Plan preventive work and raise corrective work orders."],["Review reliability","Read dashboards and reports to decide what to service next."]];
export const demoTabs = [
 {label:"Asset registry",cols:["Asset ID","Name","Line","Status"],rows:[["PMP-0142","Feed pump A","Line 2","Operational"],["CMP-0087","Air compressor","Utilities","Watch"],["CNV-0311","Belt conveyor","Line 4","Operational"],["GBX-0059","Gearbox","Line 1","Critical"]]},
 {label:"Inspections",cols:["Date","Asset","Reading","Severity"],rows:[["02 Dec","PMP-0142","Vibration 3.1 mm/s","Operational"],["01 Dec","CMP-0087","Temp 91 °C","Watch"],["29 Nov","GBX-0059","Oil debris high","Critical"],["27 Nov","CNV-0311","Belt wear 12%","Operational"]]},
 {label:"Maintenance",cols:["Task","Asset","Due","Status"],rows:[["Bearing lubrication","PMP-0142","12 Dec","Operational"],["Filter change","CMP-0087","05 Dec","Watch"],["Gearbox overhaul","GBX-0059","30 Nov","Critical"],["Belt tension check","CNV-0311","18 Dec","Operational"]]},
 {label:"Failures",cols:["Date","Asset","Cause","Status"],rows:[["28 Nov","GBX-0059","Gear tooth wear","Critical"],["14 Nov","CMP-0087","Valve leak","Watch"],["02 Nov","PMP-0142","Seal failure","Operational"],["19 Oct","CNV-0311","Roller seizure","Operational"]]},
 {label:"Reports",cols:["Report","Scope","Period","Format"],rows:[["Asset condition","All facilities","Monthly","PDF"],["Overdue maintenance","Line 1–4","Weekly","PDF"],["Failure history","Per asset","Quarterly","CSV"],["User activity","Administrators","Monthly","CSV"]]}];
export const uses: {t:string;d:string;i:LucideIcon}[] = [
 {t:"Manufacturing lines",d:"Keep pumps, conveyors and presses on schedule and see which line fails most often.",i:Factory},
 {t:"Power and utilities",d:"Track transformer, turbine and switchgear inspections in one auditable history.",i:Zap},
 {t:"Oil and gas",d:"Record condition readings on remote rotating equipment and follow each repair to closure.",i:Fuel},
 {t:"Mining",d:"Manage heavy equipment maintenance across sites without separate spreadsheets.",i:Pickaxe},
 {t:"Fleet and logistics",d:"Plan service for vehicles and handling equipment and keep failure causes on file.",i:Truck}];
export const nvidia: {t:string;d:string;i:LucideIcon}[] = [
 {t:"NVIDIA Metropolis",d:"Computer vision technologies for industrial monitoring environments.",i:Camera},
 {t:"NVIDIA DeepStream",d:"Video analytics toolkit for processing video streams.",i:Video},
 {t:"NVIDIA TAO Toolkit",d:"AI model development and adaptation toolkit.",i:Brain},
 {t:"NVIDIA Triton Inference Server",d:"Platform for deploying and serving AI models.",i:Server},
 {t:"NVIDIA Jetson",d:"Edge computing platform for connected AI applications.",i:Cpu}];
export const flow = ["Industrial monitoring","Computer vision","Edge computing","Inference","Vantira records"];
export const plans = [
 {n:"Starter",m:49,d:"For a single site getting its records in order.",f:["Up to 250 assets","5 users","Inspections and maintenance schedules","Standard reports"]},
 {n:"Professional",m:149,d:"For plants running preventive maintenance at scale.",f:["Up to 2,500 assets","25 users","Work orders and failure tracking","Role-based access","Date-based reports"],hot:true},
 {n:"Enterprise",m:0,d:"For multi-site organizations with reporting needs.",f:["Unlimited assets","Unlimited users","Enterprise reporting","Activity history exports","Priority onboarding"]}];
export const team = [["Nimal Perera","Chief Executive Officer"],["Ayesha Fernando","Head of Reliability Engineering"],["Kavindu Silva","Lead Software Engineer"],["Dilani Jayasuriya","Product and Customer Success"]];
export const quotes = [["We finally see every pump's inspection history without opening three spreadsheets.","Maintenance Manager","Placeholder Manufacturing Co."],["Overdue maintenance used to surface after the fact. Now it is the first thing on the dashboard.","Reliability Engineer","Placeholder Energy Ltd."],["Operators log findings in minutes and the follow-up work order is already assigned.","Plant Operations Lead","Placeholder Mining Group"]];
export const faqs = [["What does Vantira do?","It stores equipment records, inspections, maintenance schedules and failure histories in one web application, with dashboards and reports on top."],["Does Vantira predict failures automatically?","Not in the initial release. Sensor integration, telemetry ingestion and automated AI prediction are planned for later; today Vantira makes recurring failures visible from your own records."],["What is the NVIDIA section about?","It shows proposed technical capabilities for future monitoring. The application itself is a PHP/Laravel and SQL management system."],["Who can see what?","Administrators assign roles and permissions so each person sees only what their job needs."],["How is pricing set?","By registered assets, users and enterprise reporting requirements."],["Can we export reports?","Yes. Asset-level and date-based reports are part of the platform."]];
