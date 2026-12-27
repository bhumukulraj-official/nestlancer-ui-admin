# API map — operator console

Source: `nestlancer-api-public/gateway/src/modules/admin/admin.controller.ts` (authoritative route list), `services/admin/src/services/*`, `services/admin/src/dto/*`, `docs/api/services/admin.md`. Base path `/api/v1/admin`. Envelope: `{ status, data|error, pagination?, metadata }`. Money **INR**, stored in **paise**, displayed `en-IN`. All admin routes require the `ADMIN` role.

> Fixture-first build: the prototype mirrors these payloads in `design/fixtures/`. Every CTA must resolve to a real endpoint below or be labelled demo-only.

## Dashboard / analytics
| UI | Method + path | Key fields / states |
|---|---|---|
| Dashboard overview | `GET /dashboard/overview?period=TODAY\|WEEK\|MONTH\|QUARTER\|YEAR` | `period{start,end,days}`, `summary{totalUsers,newUsers,activeProjects,completedProjects,pendingRequests,openQuotes,revenueThisMonth,currency}`, `trends{users,revenue,projects,requests}{current,previous,change,trend}`, `recentActivity[]`, `alerts[]`, `charts{revenueByMonth,usersByDay,projectsByStatus}`, `quickStats{avgProjectValue,avgProjectDuration,clientSatisfaction,repeatClientRate}`, `systemHealth` |
| Revenue analytics | `GET /dashboard/revenue?period=&from=&to=` | revenue breakdown, growth, chart data |
| User metrics | `GET /dashboard/users?period=` | total/new, trend, role distribution |
| Project metrics | `GET /dashboard/projects?period=` | active/completed, status breakdown, avg duration |
| Performance | `GET /dashboard/performance` | app health, response times, resource usage |
| Recent activity | `GET /dashboard/activity?limit=1..100` | audit-derived feed |
| System alerts | `GET /dashboard/alerts` | prioritized alerts |
| Reports | `GET /reports` · `POST /reports` · `GET /reports/:id/download` | generated analytics exports |

## Users & trust
| UI | Method + path |
|---|---|
| Users directory | `GET /users` · `GET /users/search` · `GET /users/:userId` |
| Edit / role / status | `PATCH /users/:userId` · `PATCH /users/:userId/role` · `PATCH /users/:userId/status` |
| Password | `POST /users/:userId/force-password-reset` · `POST /users/:userId/reset-password` |
| Sessions | `GET /users/:userId/sessions` · `DELETE /users/sessions/:sessionId` · `POST /users/:userId/terminate-all-sessions` |
| Activity / delete / restore | `GET /users/:userId/activity` · `DELETE /users/:userId` · `POST /users/:userId/restore` |
| Bulk / export | `POST /users/bulk` · `GET /users/:userId/export` |
| Security stats | `GET /users/security-stats` · `GET /users/logs` |
| Impersonation | `POST /users/:userId/impersonate` · `POST /impersonate/end` · `GET /impersonate/sessions` |

## Audit
`GET /audit` · `GET /audit/logs` · `GET /audit/stats` · `GET /audit/user/:userId` · `GET /audit/resource/:type/:id` · `GET /audit/:id` · `POST /audit/export` · `GET /logs` · `GET /logs/security-stats`
Filters: `userId`, `resourceType`, `action`, `from`, `to`, pagination.

## System
`GET/PATCH /system/config` · `GET /system/features` · `PATCH /system/features/:flag` · `GET /system/jobs` · `POST /system/jobs/:id/retry` · `DELETE /system/jobs/:id` · `GET/POST /system/email-templates` · `POST /system/email-templates/preview` · `GET/PATCH /system/email-templates/:id` · `GET /system/email-templates/:id/preview` · `POST /system/email-templates/:id/test` · `POST /system/cache/clear[/:key]` · `GET /system/logs[/download]` · `POST /system/announcements` · `POST /system/maintenance`

## Payments / money ops
`GET /payments` · `/payments/stats` · `/payments/summary` · `/payments/milestones` · `/payments/milestones/:id` · `/payments/milestones/:id/payments` · `POST /payments/milestones/:id/mark-complete|request-payment|release` · `POST /payments/projects/:projectId/milestones` · `PATCH /payments/milestones/:id` · `GET /payments/disputes[/:id]` · `PATCH /payments/disputes/:id` · `POST /payments/disputes/:id/resolve|respond` · `GET /payments/revenue/export` · `/payments/:id/receipt` · `/payments/:id/documents/versions` · `/payments/:id/invoice` · `/payments/reconciliation` · `/payments/revenue/report` · `/payments/methods/supported` · `GET/POST /payments/accounts` · `PATCH/DELETE /payments/accounts/:id` · `GET/POST /payments/company-legal` · `PATCH/DELETE /payments/company-legal/:id` · `POST /payments/manual` · `POST /payments/:id/manual-payment` · `POST /payments/projects/:projectId/reconcile-state` · `POST /payments/reconcile` · `PATCH /payments/settings` · `GET /payments/:id` · `/payments/:id/transactions` · `/payments/:id/timeline` · `POST /payments/:id/refund|cancel|verify|approve-transfer|reject-transfer`

## Messages / notifications / moderation
`POST /messages/projects/:projectId/system` · `GET /messages` · `/messages/stats` · `/messages/analytics` · `/messages/conversations` · `/messages/project/:projectId` · `/messages/flagged` · `/messages/moderation-history` · `POST /messages/flagged/:id/dismiss` · `DELETE /messages/flagged/:id` · `POST /messages/flagged/:id/escalate|restore` · `DELETE /messages/:id` · `POST /messages/:id/flag`
`GET /notifications` · `/notifications/stats` · `/notifications/delivery-report` · `POST /notifications/send|broadcast|segment` · `DELETE /notifications/user/:userId` · `POST /notifications/:id/resend` · `GET/POST /templates`, `/notifications/templates` · `PATCH/DELETE /templates/:id`, `/notifications/templates/:id`

## Content / portfolio / media
Blog: `GET /blog/analytics[/engagement|top-posts|:id]` · `GET/POST /posts` · `POST /posts/export|import` · `GET/PATCH/DELETE /posts/:id` · `POST /posts/:id/publish|feature|unfeature|unpublish|pin|schedule|unpin|duplicate|archive` · `PATCH /posts/settings` · `GET /posts/:id/revisions` · `POST /posts/:id/revisions/:revisionId/restore` · `GET /comments[/pending|reported]` · `PATCH|POST /comments/:id/approve` · `DELETE /comments/:id` · `POST|PATCH /comments/:id/reject|spam|pin|unpin|reply` · `/blog/categories|tags|authors` CRUD + merge
Portfolio: `GET/POST /portfolio` · `/portfolio/reorder` · `/portfolio/bulk-update` · `/portfolio/analytics[/:itemId]` · `/portfolio/categories` CRUD · `/portfolio/:id` GET/PATCH/DELETE · `publish|unpublish|archive|duplicate|toggle-featured` · media upload/thumbnail/featured-video/reorder · `/portfolio/:id/privacy`
Projects: `GET /projects[/stats]` · `/projects/:id` GET/PATCH · `/projects/:id/status` · `/status-history` · `archive|extend|duplicate|unarchive|export` · `/projects/:id/team` · `/projects/:id/analytics` · `/projects/:id/deliverables` · `/projects/:projectId/milestones` · `/milestones/:milestoneId` · `/deliverables/:deliverableId` · `/projects/from-template`
Progress: `GET/POST /progress/projects/:projectId` · `/timeline` · `PATCH .../status` · `POST .../complete` · `/analytics` · `PATCH/DELETE /progress/:entryId`
Media: admin media routes under `/media` (50 paths in the media spec) + portfolio media.

## Requests / quotes / catalogue
Requests: `GET /requests[/stats|capacity|capacity/dashboard]` · `PATCH /requests/settings/capacity` · `/requests/:id` · `PATCH /requests/:id/status` · `POST /requests/:id/quotes|/quotes/prefill` · `GET/POST /requests/:id/notes` · `PATCH /requests/:id` · `POST /requests/:id/assign` · `DELETE /requests/:id`
Quotes: `GET /quotes[/stats]` · `POST /quotes` · `POST /quotes/:id/send` · `GET/PATCH/DELETE /quotes/:id` · `duplicate|revise|resend|extend` · `/quotes/:id/history|documents/versions|pdf|contract` · `/quotes/line-item-library` CRUD · `/quotes/payment-schedule-presets`
Catalogue: `GET/POST /service-packages` · `PATCH /service-packages/:id` · `GET/POST /time-entries`

## Webhooks / contact / documents
`GET /webhooks/health|/events|` · `POST /webhooks` · `GET/PATCH/DELETE /webhooks/:id` · `POST /webhooks/:id/test` · `GET /webhooks/:id/deliveries` · `POST /webhooks/:id/enable|disable`
`GET /contact[/:id]` · `PATCH /contact/:id/status` · `POST /contact/:id/respond|spam` · `DELETE /contact/:id`
`GET /documents/verify/:documentNumber` (public, HMAC `t`) · `GET /documents/users/:userId` · `GET /documents/:documentId/download`

## Error codes (admin)
`ADMIN_001/002` admin required · `ADMIN_003` invalid config · `ADMIN_004` audit not found · `ADMIN_008` cannot impersonate admin · `ADMIN_009` rate limited · `ADMIN_010` invalid announcement · `ADMIN_013` email template not found · `ADMIN_014` feature flag not found · `ADMIN_015` maintenance already active.
