## Introduction

This is my personal implementation of the project from the book linked in this repo.
Please note that the original source code is deprecated, making this a great opportunity to look at Angular 21.


### Code and Prerequisites 

It has several key parts: 
- Employees—All the data about a company’s employees, their profiles, accessible both for the HR personnel and employees themselves 
- Recruitment—Data about the recruitment process, interviews, and admissions, accessible to the HR personnel and certain employees (usually the ones conducting technical interviews) 
- Time off—A feature where employees can request time-offs and managers can approve them. Accessible to everyone 
- Work—Data about the projects the company is working on, who reports to whom, submitting feedback, and so on. This has granular access, and some employees can see all of the pages, some can see only the parts of the pages, and so on. 
- Integrations—Communications with third-party apps, like email or calendar. For example, we might want the person who is going to conduct a technical interview to receive an email invitation, the event added to their calendar, and also to allow them to see an integrated, personalized calendar in their “work” section profile. This could mean working with third-party services like Outlook, Google Calendar, or more. 

### Remakrs to the source code

