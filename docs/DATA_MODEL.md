# Data Model (summary)

## users
- id (uuid)
- name
- email
- role (student|teacher|admin)
- created_at

## phases
- id
- code (HV 700:51)
- title
- description

## modules
- id
- phase_id
- title
- type (video|lab|quiz|text)
- content_url

## labs
- id
- manifest_url
- difficulty
- image

## instances
- id
- lab_id
- user_id
- container_id
- status
- started_at
- expires_at
