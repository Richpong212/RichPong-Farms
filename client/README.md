# RG Farm Manager

Create a modern poultry farm management web application called RG Farm.

RG Farm should help poultry farmers manage their farms from the day chicks arrive through the growing, laying, selling, and retirement stages.

The platform should not be designed only for one farm. Build it so that different poultry farmers can create accounts, register their farms, manage their own flocks, invite staff members, and access only their own farm data.

For now, build only the frontend application using realistic dummy data.

We will develop and connect the backend ourselves later.

Do not create or connect a real backend, database, authentication provider, payment system, notification provider, camera API, sensor API, or external service.

Use mock data and local frontend state for all interactions.

Application Setup

Build the frontend with:

React

TypeScript

Vite

Responsive web design

Do not use TanStack Start or any full-stack React framework.

The application must run as a standard Vite frontend project.

Keep the structure modular so that the mock data layer can later be replaced with our own backend API.

Product Name

RG Farm

Tagline:

Manage your poultry farm from one place.

Platform Model

RG Farm should support multiple users and multiple farms.

A user may:

Create a poultry farm

Manage more than one farm

Invite staff members

Assign staff roles

Create multiple poultry houses

Create and manage multiple flocks

Switch between farms

View farm-specific dashboards

Configure alerts for each farm

Keep each farm’s data separate

Use dummy user accounts, dummy farms, and dummy staff members.

Create a farm switcher in the top navigation.

Example farms:

RG Farm – Kumasi

Green Layers Farm – Accra

Sunrise Poultry – Takoradi

The default active farm should be RG Farm – Kumasi.

User Roles

Create frontend role examples for:

Farm Owner

Farm Manager

Supervisor

Farm Worker

Veterinarian

Accountant

Viewer

Use dummy permissions to demonstrate how different users may see different modules or actions.

Do not build real authentication or authorization yet.

Design Direction

Create a clean, modern, professional agricultural management dashboard.

The interface should feel simple enough for a small poultry farmer but powerful enough for a larger commercial farm.

Use:

A clean light theme

Green as the main brand colour

White cards

Soft grey backgrounds

Clear typography

Rounded interface elements

Simple charts

Responsive desktop, tablet, and mobile layouts

Clear warning, success, danger, and information states

Use a left sidebar on desktop and a mobile navigation drawer.

Main Navigation

Include:

Dashboard

Farms

Poultry Houses

Flocks

Feed

Water

Egg Production

Health

Vaccination

Biosecurity

Alerts

AI Camera

Environment

Inventory

Finance

Staff

Tasks

Reports

Settings

Dashboard

Create a farm dashboard showing the current condition of the selected farm.

Add KPI cards for:

Total farms

Total poultry houses

Active flocks

Total birds alive

Initial bird population

Mortality today

Total mortality

Feed consumed today

Feed stock remaining

Water consumed today

Eggs collected today

Current temperature

Current humidity

Active alerts

Tasks due today

Expenses this month

Revenue this month

Estimated profit

Use realistic dummy data.

Example active farm data:

Farm: RG Farm – Kumasi

Poultry house: House 1

Flock: Layer Batch 001

Breed: ISA Brown

Initial birds: 300

Birds alive: 296

Current age: 3 weeks

Current feed: Starter feed

Feed stock: 18 bags

Feed consumed today: 19.5 kg

Water consumed today: 42 litres

Mortality today: 0

Total mortality: 4

Temperature: 30°C

Humidity: 67%

Eggs today: 0

Active alerts: 3

Tasks due today: 5

Add charts for:

Feed consumption

Water consumption

Mortality

Temperature

Humidity

Farm expenses

Revenue

Egg production

Alert trends

Allow the user to filter the dashboard by:

Farm

Poultry house

Flock

Date range

Farm Management

Create a farm list page and farm details page.

Each farm should show:

Farm name

Location

Farm owner

Number of poultry houses

Number of active flocks

Total birds

Farm type

Farm status

Active alerts

Allow users to create and edit farms using frontend forms and mock state.

Farm details should include:

Overview

Poultry houses

Flocks

Staff

Environment

Inventory

Finance

Alerts

Settings

Poultry Houses

Create a poultry house management page.

Each poultry house should show:

House name

Farm

Capacity

Current bird count

Active flock

Temperature

Humidity

Ventilation status

Water status

Feed status

Biosecurity status

Active alerts

Example poultry houses:

House 1

House 2

Brooder House

Layer House

Isolation House

Flock Management

Create a flock list and flock details page.

Each flock should show:

Flock name

Farm

Poultry house

Breed

Arrival date

Current age

Initial bird count

Birds alive

Total mortality

Current feed stage

Expected laying date

Flock purpose

Status

Support flock purposes such as:

Layers

Broilers

Breeders

Pullets

Cockerels

The flock details page should contain:

Overview

Feed

Water

Health

Vaccination

Mortality

Egg production

Expenses

Tasks

Notes

Alert history

Feed Management

Create a feed management page supporting:

Starter feed

Grower feed

Layer feed

Finisher feed

Supplements

Custom feed types

Show:

Current stock

Number of bags

Bag weight

Daily consumption

Average consumption

Estimated days remaining

Supplier

Cost per bag

Last purchase date

Next expected purchase

Minimum stock level

Assigned farm

Assigned flock

Add a feed schedule showing when each flock should transition between feed stages.

Create a feed transition interface showing:

Current feed

Next feed

Recommended transition date

Transition status

Gradual mixing plan

Notes

Example gradual transition:

Day 1: 75% current feed and 25% new feed

Day 2: 75% current feed and 25% new feed

Day 3: 50% current feed and 50% new feed

Day 4: 25% current feed and 75% new feed

Day 5: 100% new feed

These values are dummy recommendations and should be editable.

Water Management

Create a water monitoring page showing:

Water consumed today

Average daily consumption

Water tank level

Water source

Last tank cleaning

Next cleaning date

Medication added to water

Drinker status

Possible leak alerts

Water quality notes

Allow filtering by farm, poultry house, and flock.

Egg Production

Create an egg production page showing:

Eggs collected today

Good eggs

Broken eggs

Dirty eggs

Small eggs

Medium eggs

Large eggs

Production percentage

Average egg weight

Weekly production

Monthly production

Egg sales

Revenue from eggs

For young flocks, show:

This flock is still in the growing stage. Egg production tracking will begin when laying starts.

Include historical dummy data from an older flock so charts and reports can still be displayed.

Health Management

Create a daily health-check page.

Include checks for:

Coughing

Sneezing

Diarrhoea

Lameness

Poor appetite

Low water intake

Unusual noise

Weak birds

Isolated birds

Feather loss

Eye or nose discharge

Sudden mortality

Reduced egg production

Allow users to:

Record an observation

Select the farm

Select the poultry house

Select the flock

Enter the number of affected birds

Add notes

Add a placeholder image

Assign a staff member

Mark whether a veterinarian was contacted

Create an alert

Create a follow-up task

Create a health-history timeline.

Vaccination

Create a vaccination schedule with:

Vaccine name

Disease prevented

Recommended bird age

Scheduled date

Completion status

Dosage

Administration method

Responsible staff member

Farm

Poultry house

Flock

Notes

Include dummy records for:

Newcastle disease

Gumboro

Marek’s disease

Fowl pox

Infectious bronchitis

Use both calendar and list views.

Allow overdue vaccinations to automatically appear as frontend alerts.

Biosecurity

Create a biosecurity page with a daily checklist.

Include:

Footbath changed

Correct disinfectant used

Farm entrance cleaned

Visitors logged

Vehicles disinfected

Staff wearing farm clothing

Hands sanitised

Dead birds disposed of correctly

Equipment disinfected

Rodent-control inspection completed

Farm doors secured

Water source checked

Poultry house access controlled

Isolation area checked

Create a visitor log containing:

Visitor name

Phone number

Farm visited

Poultry house visited

Reason for visit

Arrival time

Departure time

Last poultry farm visited

Biosecurity declaration

Disinfection completed

Staff member responsible

Create a footbath log showing:

Farm entrance

Date

Time

Chemical used

Dilution recorded

Person responsible

Condition of solution

Replacement time

Use dummy disinfectant examples such as:

Virkon S

Chlorine solution

TH4

Iodophor disinfectant

Do not show chemical-mixing instructions. Display a safety message asking users to follow the manufacturer’s label and veterinary guidance.

Alert System

Create a complete farm alert system.

The alert centre should allow users to:

View alerts

Filter alerts

Acknowledge alerts

Assign alerts

Mark alerts as in progress

Resolve alerts

Dismiss alerts

Add notes

Review alert history

Alert categories:

Feed

Water

Temperature

Humidity

Mortality

Bird health

Vaccination

Biosecurity

Inventory

Egg production

Equipment

Finance

Staff tasks

AI camera

Environment

Severity levels:

Critical

High

Medium

Low

Information

Alert statuses:

New

Acknowledged

Assigned

In progress

Resolved

Dismissed

Each alert should show:

Alert title

Description

Severity

Category

Farm

Poultry house

Flock

Date and time

Status

Assigned staff member

Recommended action

Notes

Activity timeline

Create realistic dummy alerts such as:

High temperature detected

Starter feed running low

Vaccination due tomorrow

Footbath requires replacement

Water consumption below normal

Unusual bird inactivity detected

Medicine stock running low

Daily health check not completed

Mortality above expected level

Poultry house door left open

Add alert summary cards for:

Critical alerts

New alerts

Assigned alerts

Unacknowledged alerts

Resolved today

Total active alerts

Allow filtering by:

Farm

Poultry house

Flock

Severity

Category

Date

Status

Assigned staff member

Alert Configuration

Create an alert configuration page.

Allow each farm to configure:

Alert categories

Minimum alert severity

Notification recipients

Quiet hours

Immediate alerts

Daily alert summaries

Weekly farm reports

Escalation time

Emergency contacts

Default staff assignments

Farm-specific thresholds

Notification channel options:

In-app

Email

SMS

WhatsApp

Push notification

These are only frontend settings.

Do not connect them to real notification services.

Allow users to create alert rules such as:

Temperature above a selected value

Temperature below a selected value

Humidity outside the selected range

Feed stock below a selected number of bags

Water intake below the expected average

Mortality above a selected percentage

Vaccination overdue

Biosecurity task incomplete

Inventory item near expiry

Staff task overdue

Egg production below target

Create an alert-rule builder using frontend forms and dummy data.

Tasks

Create a task-management page.

Tasks should support:

Task title

Description

Farm

Poultry house

Flock

Assigned staff member

Due date

Due time

Priority

Status

Recurrence

Checklist

Notes

Example tasks:

Feed birds

Refill drinkers

Check weak birds

Change footbath

Record mortality

Clean farm entrance

Inspect house temperature

Collect eggs

Update inventory

Complete vaccination

Clean water tank

Task statuses:

Not started

In progress

Completed

Overdue

Cancelled

AI Camera

Create an AI camera-monitoring interface using placeholder camera feeds.

Show camera zones such as:

House 1

House 2

Feed area

Water area

Isolation area

Farm entrance

Create dummy AI detections for:

Bird not moving

Bird isolated

Possible lameness

Overcrowding

Aggressive pecking

Empty feeder

Empty drinker

Dead bird

Dirty litter

Unauthorised entrance

Allow each detection to create a frontend alert or task.

Do not build actual computer vision or live-stream integrations.

Environment

Create an environment-monitoring page for:

Temperature

Humidity

Ammonia

Carbon dioxide

Light level

Ventilation status

Outdoor weather

Poultry house temperature

Water temperature

Use dummy sensor data and charts.

Include normal, warning, and critical range indicators.

Allow thresholds to be configured separately for each poultry house.

Inventory

Create inventory categories for:

Feed

Vaccines

Medicine

Disinfectants

Supplements

Cleaning supplies

Farm equipment

Egg trays

Packaging

Protective clothing

Show:

Item name

Farm

Category

Quantity

Unit

Minimum stock

Supplier

Cost

Expiry date

Storage location

Stock status

Add dummy low-stock and expiry alerts.

Finance

Create finance pages for:

Expenses

Revenue

Profit and loss

Supplier payments

Egg sales

Bird sales

Feed purchases

Medicine purchases

Staff costs

Equipment costs

Utilities

Other income

Allow filtering by farm and date range.

Show amounts using US dollar formatting.

Example dummy categories:

Feed: $1,450

Vaccines and medicine: $280

Utilities: $160

Labour: $600

Equipment: $220

Egg revenue: $0 for the active flock

Other farm revenue: $350

Staff

Create a staff-management page showing:

Staff name

Role

Phone number

Email

Assigned farm

Assigned poultry house

Shift

Attendance

Current tasks

Emergency contact

Status

Allow farm owners to invite dummy staff members and assign frontend roles.

Reports

Create a reports page with:

Daily farm report

Weekly flock report

Monthly performance report

Feed consumption report

Water consumption report

Mortality report

Health report

Vaccination report

Biosecurity report

Egg production report

Inventory report

Financial report

Staff task report

Alert history report

Add:

Farm filters

Poultry-house filters

Flock filters

Date filters

Report preview

Dummy export buttons

Do not build real PDF, Excel, or file generation yet.

Settings

Create settings for:

Account profile

Farm details

Poultry houses

Flock stages

Feed types

Alert rules

Notification recipients

Currency

Measurement units

Staff roles

Staff permissions

Camera placeholders

Sensor placeholders

Data display preferences

Frontend Behaviour

Use realistic dummy data throughout the application.

All forms and buttons should work at the frontend level using local state or mock data.

Include:

Loading states

Empty states

Error states

Success messages

Toast notifications

Confirmation dialogs

Search

Filtering

Sorting

Pagination

Responsive tables

Mobile-friendly cards

Do not hardcode all mock data directly inside page components.

Create a clean mock data layer and reusable frontend models so the application can later connect to our own API.

The final result should be a polished, responsive, multi-farm poultry management frontend called RG Farm, built as a standard React, TypeScript, and Vite application.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c169e5d9-96b4-48d1-8a76-2980a39ca34c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
