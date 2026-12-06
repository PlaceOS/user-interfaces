import "./chunk-RQBZITXC.js";

// apps/concierge/src/environments/settings.schema.json
var type = "object";
var description = "Customisable settings for the concierge app";
var properties = {
  name: {
    type: "string",
    description: "Name of the application"
  },
  short_name: {
    type: "string",
    description: "Short name for the application"
  },
  logo_light: {
    $ref: "#/$defs/logo",
    description: "Logo shown when using the light theme. Also used in generated PDF reports."
  },
  logo_dark: {
    $ref: "#/$defs/logo",
    description: "Logo shown when using the dark theme. Also used in generated PDF reports."
  },
  default_route: {
    type: "string",
    description: "Route that the app opens when the URL is `/` or does not match a page. e.g. `/book/rooms`. When empty, these URLs show a blank page."
  },
  currency: {
    type: "string",
    description: "Default currency code for pricing (e.g. catering orders). Defaults to `USD`"
  },
  staff_search_exclude_guests: {
    type: "boolean",
    default: true,
    description: "Exclude Microsoft Entra Guest accounts from staff and host directory searches. Set false to include directory guests. Multi-person attendee pickers keep directory guests eligible, as in Workplace. Does not affect basic_user_search or PlaceOS visitor records."
  },
  use_24_hour_time: {
    type: "boolean",
    description: "Whether times are displayed using a 24 hour clock"
  },
  week_start: {
    type: "number",
    enum: [0, 1, 2, 3, 4, 5, 6],
    enumNames: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    description: "Day of the week that calendars and week views start on. `0` for Sunday through `6` for Saturday. Defaults to `0`"
  },
  use_region: {
    type: "boolean",
    description: "Whether data is scoped to the active region instead of the active building. Affects desks, parking, lockers, visitors, reports and other listings."
  },
  admin_group: {
    type: "string",
    description: "Name of the user group that grants access to admin sections of the app. `placeos_admin` and `placeos_support` are also admin in the sidebar and parking pages. Defaults to `concierge_admins`. When unset in all settings, the app uses `admin`."
  },
  features: {
    type: "array",
    description: "List of features enabled in the app. Each value shows the sidebar links with the same ID. Values: `spaces`, `desks`, `parking`, `parking-bookings`, `parking-manage`, `lockers`, `assets`, `catering`, `visitors`, `visitor-rules`, `zones`, `maps`, `points`, `emergency-contacts`, `points-of-interest`, `url-management`, `remote-setup`, `remote-debug`, `email-templates`, `deals-n-offers`, `internal-users`, `events`, `surveys`, `attendance-report`, `booking-report`, `desk-report`, `parking-report`, `lockers-report`, `catering-report`, `contact-tracing-report`, `assets-report`, `visitors-report`, `user-report`",
    items: { type: "string" }
  },
  feature_groups: {
    type: "object",
    description: "Mapping of feature names to the list of user groups allowed to access that feature. e.g. `parking-requests`. Features without an entry are available to all users.",
    additionalProperties: {
      type: "array",
      items: { type: "string" }
    }
  },
  map_studio_url: {
    type: "string",
    description: "Where Map Management's `Open in Map Studio` link goes. Defaults to `/map-studio/`"
  },
  explore: {
    type: "object",
    description: "Settings associated with maps",
    properties: {
      wayfinding: {
        type: "boolean",
        description: "Whether levels can have wayfinding. Shows `Edit wayfinding` in Map Management, where the walkable area, exits, lifts and stairs of a level are set. Turn on the same setting in the apps that show directions. Defaults to `false`"
      }
    }
  },
  maps: {
    type: "object",
    description: "Settings associated with Map Management",
    properties: {
      disable_3d_conversion: {
        type: "boolean",
        description: "Whether converting maps to 3D is turned off. Hides `Convert to 3D` and `Edit 3D view` in Map Management and closes the 3D page of a level. Maps that already have a 3D view keep it. Defaults to `false`"
      }
    }
  },
  has_uploads: {
    type: "boolean",
    description: "Whether file upload support (S3/cloud storage) is available in the app"
  },
  bulk_actions: {
    type: "boolean",
    description: "Whether staff can select several rows to approve or reject bookings and requests, or to change the status of catering orders"
  },
  custom_reports: {
    type: "array",
    description: "Custom report pages to add to the reports section. Each report is rendered as an embedded page.",
    items: { $ref: "#/$defs/custom_report" }
  },
  locales: {
    type: "array",
    description: "List of locales that can be selected for the application",
    items: { $ref: "#/$defs/locale" }
  },
  banner: {
    type: "object",
    description: "Message banner shown at the top of the app. The banner shows when `content` or `message` is set. When a user closes the banner, it stays closed until the `id` changes.",
    properties: {
      id: {
        type: "string",
        description: "Unique ID of the banner message. The settings form sets it to the date and hour of the edit."
      },
      type: {
        type: "string",
        enum: ["info", "warn", "error"],
        enumNames: ["Info", "Warning", "Error"],
        description: "Style of the banner. Defaults to `info`"
      },
      content: {
        type: "string",
        description: "Text of the banner"
      },
      message: {
        type: "string",
        description: "Alternative key for the text of the banner"
      }
    }
  },
  group_events_calendar: {
    type: "string",
    description: "ID of the calendar used for storing group events"
  },
  induction_enabled: {
    type: "boolean",
    description: "Whether the visitor induction flow is enabled. Requires `induction_details` to be set."
  },
  induction_details: {
    type: "string",
    description: "Text content of the visitor induction agreement shown in the induction modal"
  },
  workplace_metadata_key: {
    type: "string",
    description: "Name of the zone metadata key storing workplace app settings. Defaults to `workplace_app`"
  },
  workplace_desk_action_path: {
    type: "string",
    description: "Path added after the workplace URL for desk QR code links. The app replaces `{asset_id}` with the encoded desk ID. Defaults to `/#/book/code?asset_id={asset_id}`"
  },
  concierge_metadata_key: {
    type: "string",
    description: "Name of the zone metadata key storing concierge app settings. Used by the settings form, the induction settings and the support issue types list. When unset, the app reads the legacy `concierge_app` setting. Defaults to `concierge_app`"
  },
  visitor_kiosk_metadata_key: {
    type: "string",
    description: "Name of the zone metadata key storing visitor kiosk app settings. Used by the visitor kiosk settings form, the induction settings and the visitor listing. When unset, the induction settings and the visitor listing read the legacy `visitor_kiosk_app` setting. Defaults to `visitor-kiosk_app`"
  },
  visitor_kiosk_app: {
    type: "string",
    description: "Legacy alias for `visitor_kiosk_metadata_key`"
  },
  concierge_app: {
    type: "string",
    description: "Legacy alias for `concierge_metadata_key`"
  },
  workplace_url_path: {
    type: "string",
    description: "URL path of the workplace app, used when generating desk QR code links. Defaults to `/workplace`"
  },
  public_url_path: {
    type: "string",
    description: "URL path of the public app, used for public links to group events. Defaults to `/public`"
  },
  kiosk_url_path: {
    type: "string",
    description: "URL path of the map kiosk app, used when generating point of interest and short URL links. Defaults to `/map-kiosk`"
  },
  control_path: {
    type: "string",
    description: "URL path of the room control app, used for links from the room manager listing"
  },
  short_url_public_key: {
    type: "string",
    description: "Public key used when generating short URLs for points of interest"
  },
  bookings: {
    type: "object",
    description: "General booking settings. Used as fallbacks for desk, parking and locker booking flows.",
    properties: {
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can create bookings on behalf of other users"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether booking dates and times are handled in the active building's timezone instead of the local timezone. Affects desks, lockers, visitors and email broadcasts. Parking uses this value when `parking.use_building_timezone` is unset."
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      min_duration: {
        type: "number",
        description: "Minimum booking duration in minutes. Defaults to `30`"
      },
      max_duration: {
        type: "number",
        description: "Maximum booking duration in minutes. Defaults to `480` (8 hours) for parking and locker bookings. Visitor invites use `180` when `visitors.max_duration` and this key are not set."
      },
      duration_step: {
        type: "number",
        description: "Step in minutes between the durations of the visitor invite duration field. Fallback for `visitors.duration_step`. Defaults to `15`"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether users can select any staff user as the host of a visitor invite. Fallback for `visitors.can_book_for_anyone`"
      },
      multiple_visitors: {
        type: "boolean",
        description: "Whether one visitor invite can include more than one visitor. Defaults to `false`"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of selectable booking durations in minutes",
        items: { type: "number" }
      },
      available_period: {
        type: "number",
        description: "Number of days into the future that bookings can be made. Defaults to `7`"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether all day bookings are allowed. Fallback for `lockers.allow_all_day` and `visitors.allow_all_day`. When unset, locker bookings allow all day and visitor invites do not."
      },
      all_day_default: {
        type: "boolean",
        description: "Whether the all day option is enabled by default for new bookings"
      },
      all_day_period: {
        $ref: "#/$defs/all_day_period"
      }
    }
  },
  desks: {
    type: "object",
    description: "Settings associated with the desk booking flow",
    properties: {
      use_assets: {
        type: "boolean",
        description: "Whether desk resources are read from and managed through the assets API instead of Zone metadata"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether concierge users can create desk bookings on behalf of other users"
      },
      max_assigned_count: {
        type: "number",
        description: "Maximum number of desks that can be assigned to a single user. `0` for unlimited"
      },
      hide_user_list_download: {
        type: "boolean",
        description: "Whether to hide the desk booking user list download action on the desks view"
      },
      default_duration: {
        type: "number",
        description: "Default duration in minutes for new desk bookings. Defaults to `60`"
      },
      all_day_default: {
        type: "boolean",
        description: "Whether the all day option is enabled by default for new desk bookings. Falls back to `bookings.all_day_default`"
      },
      allow_deleting: {
        type: "boolean",
        description: "Whether desk bookings can be deleted from the desk bookings list. Defaults to `false`"
      }
    }
  },
  events: {
    type: "object",
    description: "Settings associated with meeting room bookings and the day view",
    properties: {
      allow_setup_breakdown: {
        type: "boolean",
        description: "Whether setup and breakdown times can be viewed and set on room bookings"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether event dates and times are handled in the active building's timezone instead of the local timezone"
      },
      day_timeline_view: {
        type: "string",
        enum: ["default", "inverted"],
        enumNames: ["Default", "Inverted"],
        description: "Layout of the day timeline. `default` shows rooms as columns across the top and hours down the side. `inverted` shows rooms as rows in the left column and hours across the top. Defaults to `inverted`"
      },
      block_start: {
        type: "number",
        description: "Earliest hour of the day (0-24) shown on the day timeline. Defaults to `7`"
      },
      block_end: {
        type: "number",
        description: "Latest hour of the day (0-24) shown on the day timeline. Defaults to `19`"
      },
      block_height: {
        type: "number",
        description: "Height in rem of each hour block on the `default` day timeline. The `inverted` view does not use it. Defaults to `5`"
      },
      multiple_spaces: {
        type: "boolean",
        description: "Whether one meeting can use multiple rooms"
      },
      allow_multiple_spaces: {
        type: "boolean",
        description: "Legacy alias for `multiple_spaces`. Either key set to `true` enables multiple room selection."
      },
      custom_actions: {
        type: "array",
        description: "Additional custom actions shown in the action menu of room bookings",
        items: { $ref: "#/$defs/event_custom_action" }
      },
      allow_edit: {
        type: "boolean",
        description: "Whether room bookings can be edited from the day view and booking lists. Defaults to `false`"
      },
      allow_deleting: {
        type: "boolean",
        description: "Whether room bookings can be deleted from the room bookings list. Defaults to `false`"
      },
      booking_unavailable: {
        type: "boolean",
        description: "Whether the event calendar is unavailable. Hides event actions on room bookings."
      },
      hide_attendees: {
        type: "boolean",
        description: "Whether to hide the attendees field in the event booking form"
      },
      hide_notes: {
        type: "boolean",
        description: "Whether to hide the notes field in the event booking form"
      },
      has_assets: {
        type: "boolean",
        description: "Whether assets can be requested as part of event bookings"
      },
      allow_externals: {
        type: "boolean",
        description: "Whether external attendees can be added to event bookings"
      },
      allow_international: {
        type: "boolean",
        description: "Whether each attendee can be flagged as international in the event booking form"
      },
      allow_attendee_internal_or_external: {
        type: "boolean",
        description: "Whether each attendee can be marked internal or external in the event booking form"
      },
      allow_multiday: {
        type: "boolean",
        description: "Whether events are allowed to span multiple days"
      },
      strict_capacity_check: {
        type: "boolean",
        description: "Whether attendee counts are strictly limited to the capacity of the selected space"
      },
      max_duration: {
        type: "number",
        description: "Maximum event duration in minutes. Defaults to `480` (8 hours)"
      },
      min_duration: {
        type: "number",
        description: "Minimum room booking duration in minutes. Defaults to `30`"
      },
      default_duration: {
        type: "number",
        description: "Duration in minutes of a new room booking. Defaults to `60`"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of selectable room booking durations in minutes",
        items: { type: "number" }
      },
      duration_step: {
        type: "number",
        description: "Step in minutes between the durations of the room booking duration field. Defaults to `30`"
      },
      available_period: {
        type: "number",
        description: "Number of days into the future that group events can be created, on the group events page. Unset for no limit. Room bookings use `allowed_future_days`."
      },
      allowed_future_days: {
        type: "number",
        description: "Number of days into the future that users can select in the room booking form and the room selection filters. Defaults to `180`"
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether the room booking form shows the all day option. Defaults to `false`"
      },
      all_day_period: {
        $ref: "#/$defs/all_day_period"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether the room booking form lets users select a host from the users they can book for. Defaults to `false`"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether the room booking form lets users select any staff user as the host. Defaults to `false`"
      },
      allow_visibility: {
        type: "boolean",
        description: "Whether the room booking form shows the visibility options. Defaults to `false`"
      }
    }
  },
  parking: {
    type: "object",
    description: "Settings associated with parking bookings and requests",
    properties: {
      show_waitlist: {
        type: "boolean",
        description: "Whether waitlisted parking bookings are shown in parking lists. Defaults to `false`"
      },
      show_requests: {
        type: "boolean",
        description: "Whether parking requests are shown in the parking section. Access can be restricted via the `parking-requests` feature group."
      },
      disable_bookings: {
        type: "boolean",
        description: "Whether creating new parking reservations is disabled"
      },
      disable_styles: {
        type: "boolean",
        description: "Whether to disable status styling of parking spaces on the parking map"
      },
      hide_bay_number: {
        type: "boolean",
        description: "Whether to hide parking bay numbers in parking booking lists"
      },
      use_region: {
        type: "boolean",
        description: "Whether the parking pages list the levels and bookings of the active region instead of the active building. The booking list then shows a location column with the building and level of each booking. The parking report also uses the region. `use_region` also turns this on."
      },
      hide_level_selector_on_booking_list: {
        type: "boolean",
        description: "Whether to hide the level selector when viewing the parking booking list"
      },
      hide_users: {
        type: "boolean",
        description: "Whether to hide the users tab on the parking view"
      },
      hide_vehicles: {
        type: "boolean",
        description: "Whether to hide the vehicles tab on the parking view"
      },
      hide_users_and_vehicles: {
        type: "boolean",
        description: "Shorthand for `hide_users` and `hide_vehicles`. When `true`, the users and vehicles tabs are hidden, whatever the value of those keys."
      },
      hide_availability_counter: {
        type: "boolean",
        description: "Whether to hide the parking space availability counter in the parking topbar"
      },
      hide_assign_space: {
        type: "boolean",
        description: "Whether to hide the assign space action on parking bookings and requests"
      },
      allow_editing: {
        type: "boolean",
        description: "Whether parking bookings can be edited from parking lists. Defaults to `true`"
      },
      allow_editing_allocated: {
        type: "boolean",
        description: "Whether allocated parking bookings can be edited from the parking list. Falls back to `allow_editing`"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether the parking request form lets users select any staff user as the host. Defaults to `false`"
      },
      request_submission_notes_html: {
        type: "string",
        description: "HTML content shown below the parking request form. Defaults to an empty string"
      },
      show_users: {
        type: "boolean",
        description: "Whether the parking space details on the assign space map show the assigned user. Defaults to `false`"
      },
      show_status_details: {
        type: "boolean",
        description: "Whether the parking space details on the assign space map show the status of the space. Defaults to `true`"
      },
      allow_deleting: {
        type: "boolean",
        description: "Whether parking bookings can be deleted from parking lists. Defaults to `false`"
      },
      blockout_range_max_days: {
        type: "number",
        description: "Number of days from today that a bay blockout can end on. `0` or unset has no limit"
      },
      approval_system_id: {
        type: "string",
        description: "ID of the system with the `ParkingApproval` module. A bay blockout calls `move_to_waitlist` on it for each booking that clashes"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether all day parking bookings are allowed in the parking booking form. Defaults to `false`. The parking space select modal shows the all day option when this key or `bookings.allow_all_day` is `true`."
      },
      assign_space_on_approve: {
        type: "boolean",
        description: "Whether a parking space is automatically assigned when approving a parking booking"
      },
      max_assigned_count: {
        type: "number",
        description: "Maximum number of parking spaces that can be assigned to a single user. `0` for unlimited"
      },
      custom_booking_columns: {
        type: "array",
        description: "Additional columns to display in the parking bookings list, sourced from booking extension data",
        items: { $ref: "#/$defs/parking_booking_column" }
      },
      show_user_groups: {
        type: "array",
        description: "User group names to show in the parking bookings list. The column shows the groups of each booking that are in this list, and is hidden when the list is empty",
        items: { type: "string" }
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether parking dates and times are handled in the active building's timezone. The parking pages, the parking report and the parking space select modal read this key. When it is unset, they use `bookings.use_building_timezone`."
      },
      hide_user: {
        type: "boolean",
        description: "Whether to hide the details of each parking space, such as its status and user, on the map of the parking space select modal. When unset, the modal reads the legacy `parkings.hide_user` key."
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      min_duration: {
        type: "number",
        description: "Minimum parking booking duration in minutes. Falls back to `bookings.min_duration`"
      },
      max_duration: {
        type: "number",
        description: "Maximum parking booking duration in minutes. Falls back to `bookings.max_duration`"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of selectable parking booking durations in minutes. Falls back to `bookings.custom_duration_options`",
        items: { type: "number" }
      },
      available_period: {
        type: "number",
        description: "Number of days into the future that parking can be booked. In the parking booking form, falls back to `bookings.available_period`, then `7`. The parking space select modal uses `7` when this key is not set and does not read `bookings.available_period`."
      }
    }
  },
  lockers: {
    type: "object",
    description: "Settings associated with the locker booking flow",
    properties: {
      disabled_date_select: {
        type: "boolean",
        description: "Whether the date and time fields are disabled in the locker booking form"
      },
      disabled_start_time: {
        type: "boolean",
        description: "Whether the start time field is disabled in the locker booking form"
      },
      hide_end_time: {
        type: "boolean",
        description: "Whether to hide the end time field in the locker booking form"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether all day locker bookings are allowed in the locker booking form and the locker select modal. Falls back to `bookings.allow_all_day`. Defaults to `true`"
      },
      allow_time_changes: {
        type: "boolean",
        description: "Whether users can change the date and time in the locker select modal. Defaults to `true`. When `false`, the modal also hides the all day option."
      },
      all_day_default: {
        type: "boolean",
        description: "Whether the all day option is enabled by default for new locker bookings. Falls back to `bookings.all_day_default`"
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      min_duration: {
        type: "number",
        description: "Minimum locker booking duration in minutes. Falls back to `bookings.min_duration`. Defaults to `30`"
      },
      max_duration: {
        type: "number",
        description: "Maximum locker booking duration in minutes. Falls back to `bookings.max_duration`. Defaults to `480` (8 hours)"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of selectable locker booking durations in minutes. Falls back to `bookings.custom_duration_options`",
        items: { type: "number" }
      },
      available_period: {
        type: "number",
        description: "Number of days into the future that lockers can be booked, in the locker booking form and the locker select modal. Falls back to `bookings.available_period`, then `90`."
      }
    }
  },
  visitors: {
    type: "object",
    description: "Settings associated with the visitor management view",
    properties: {
      all_visitors_action_window: {
        type: "number",
        description: "Time window in minutes before an event starts and after it ends during which bulk actions are available for all visitors of the event. Defaults to `15`"
      },
      hide_fields: {
        type: "array",
        description: "List of field names to hide in the visitor listing",
        items: {
          type: "string",
          enum: [
            "state",
            "date",
            "user_name",
            "checked_in_at",
            "checked_out_at",
            "status",
            "notes"
          ],
          enumNames: [
            "State",
            "Date and time",
            "Host",
            "Checked in",
            "Checked out",
            "Status",
            "Notes"
          ]
        }
      },
      allow_international: {
        type: "boolean",
        description: "Whether international visitor details are enabled in visitor listings and reports"
      },
      allow_visitor_internal_or_external: {
        type: "boolean",
        description: "Whether visitors can be marked as internal or external in visitor invitations, listings and reports"
      },
      has_parking: {
        type: "boolean",
        description: "Whether parking can be arranged for visitors. Requires the `parking` feature to be enabled."
      },
      allow_printing_label: {
        type: "boolean",
        description: "Whether visitor labels can be printed from the visitor listing. Defaults to `true`"
      },
      allow_pass_number: {
        type: "boolean",
        description: "Whether pass numbers can be set for visitors in the visitor listing and the visitor invite form. Defaults to `true`"
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      show_calendar_links: {
        type: "boolean",
        description: "Whether calendar links show after a visitor invite is sent. Defaults to `false`"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether the visitor invite form shows the all day option. Falls back to `bookings.allow_all_day`. Defaults to `false`"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can select a host from the users they can book for in the visitor invite form. Falls back to `bookings.can_book_for_others`"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether users can select any staff user as the host in the visitor invite form. Falls back to `bookings.can_book_for_anyone`. Takes priority over `can_book_for_others`"
      },
      min_duration: {
        type: "number",
        description: "Minimum visitor invite duration in minutes. Falls back to `bookings.min_duration`, then `30`"
      },
      max_duration: {
        type: "number",
        description: "Maximum visitor invite duration in minutes. Falls back to `bookings.max_duration`, then `180`"
      },
      duration_step: {
        type: "number",
        description: "Step in minutes between the durations of the visitor invite duration field. Falls back to `bookings.duration_step`, then `15`"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of selectable visitor invite durations in minutes. Falls back to `bookings.custom_duration_options`",
        items: { type: "number" }
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether visitor invite dates and times are handled in the active building's timezone. The invite form uses the building timezone when this key or `bookings.use_building_timezone` is `true`."
      }
    }
  },
  reports: {
    type: "object",
    description: "Settings associated with the reports section",
    properties: {
      features: {
        type: "array",
        description: "List of report cards shown on the reports menu page. Defaults to `attendance`, `desks`, `spaces`, `catering` and `contact-tracing`. The `/reports` route opens the desk report, so this page does not show at this time. The sidebar report links use the `*-report` values of `features`.",
        items: {
          type: "string",
          enum: [
            "attendance",
            "desks",
            "spaces",
            "catering",
            "contact-tracing",
            "user"
          ],
          enumNames: [
            "Attendance",
            "Desks",
            "Spaces",
            "Catering",
            "Contact tracing",
            "User bookings"
          ]
        }
      },
      attendance_include_weekends: {
        type: "boolean",
        description: "Whether weekends are included in attendance report calculations"
      },
      ignore_days: {
        type: "array",
        description: "Days of the week to exclude from report calculations. Either day names (e.g. `saturday`) or day indexes (0-6)",
        items: {
          type: ["string", "number"],
          enum: [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            "sunday",
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday"
          ],
          enumNames: [
            "Sunday (index)",
            "Monday (index)",
            "Tuesday (index)",
            "Wednesday (index)",
            "Thursday (index)",
            "Friday (index)",
            "Saturday (index)",
            "Sunday (name)",
            "Monday (name)",
            "Tuesday (name)",
            "Wednesday (name)",
            "Thursday (name)",
            "Friday (name)",
            "Saturday (name)"
          ]
        }
      }
    }
  },
  catering: {
    type: "object",
    description: "Settings associated with catering",
    properties: {
      use_bookings: {
        type: "boolean",
        description: "Whether catering orders are sourced from the bookings API instead of calendar events. Affects catering reports."
      }
    }
  },
  analytics: {
    type: "object",
    description: "Settings for Google Analytics",
    properties: {
      enabled: {
        type: "boolean",
        description: "Whether Google Analytics is enabled"
      },
      tracking_id: {
        type: "string",
        description: "Google Analytics tracking ID"
      }
    }
  }
};
var $defs = {
  bookable_hours: {
    type: "object",
    description: "Bookable time window as hours of the day (0-24). For example, `8` is 8:00 AM and `19` is 7:00 PM.",
    required: ["start", "end"],
    properties: {
      start: {
        type: "number",
        description: "Earliest allowed booking start time as hour of the day (0-24)."
      },
      end: {
        type: "number",
        description: "Latest allowed booking end time as hour of the day (0-24)."
      }
    }
  },
  all_day_period: {
    type: "object",
    description: "Time window of an all day booking, as hours of the day (0-24). Set the two values. When a value is missing, an all day booking uses the full day.",
    properties: {
      start: {
        type: "number",
        description: "Start hour of an all day booking (0-23)."
      },
      end: {
        type: "number",
        description: "End hour of an all day booking (1-24)."
      }
    }
  },
  logo: {
    type: ["string", "object"],
    description: "Logo to display. Either a URL string or an object with a `src` URL.",
    properties: {
      src: {
        type: "string",
        description: "URL of the logo image"
      }
    }
  },
  locale: {
    type: "object",
    required: ["id", "name"],
    properties: {
      id: {
        type: "string",
        description: "Locale code. e.g. `en-AU`, `fr`, `zh`"
      },
      name: {
        type: "string",
        description: "Translation key or display name for the locale"
      },
      local: {
        type: "string",
        description: "Name of the locale in its own language"
      },
      flag: {
        type: "string",
        description: "Flag emoji to display alongside the locale name"
      }
    }
  },
  custom_report: {
    type: "object",
    required: ["id", "name", "url"],
    properties: {
      id: {
        type: "string",
        description: "Unique URL-safe identifier for the report"
      },
      name: {
        type: "string",
        description: "Display name shown in the reports menu"
      },
      url: {
        type: "string",
        description: "URL of the report page to embed"
      },
      icon: {
        type: "string",
        description: "Material Symbols icon name for the sidebar link. Defaults to `insert_chart`"
      }
    }
  },
  event_custom_action: {
    type: "object",
    required: ["id", "name"],
    properties: {
      id: {
        type: "string",
        description: "Unique identifier for the action, passed to the action handler when selected"
      },
      name: {
        type: "string",
        description: "Display name of the action in the menu"
      },
      icon: {
        type: "string",
        description: "Material Symbols icon name to show next to the action"
      }
    }
  },
  parking_booking_column: {
    type: "object",
    required: ["field"],
    properties: {
      field: {
        type: "string",
        description: "Name of the booking extension data field to display"
      },
      name: {
        type: "string",
        description: "Display name for the column header"
      },
      display_name: {
        type: "string",
        description: "Alternative display name for the column header"
      },
      size: {
        type: "string",
        description: "CSS width of the column"
      }
    }
  }
};
var settings_schema_default = {
  type,
  description,
  properties,
  $defs
};
export {
  $defs,
  settings_schema_default as default,
  description,
  properties,
  type
};
//# debugId=34ae04f4-9e30-5f6c-827b-d5c7fcec5550
//# sourceMappingURL=settings.schema-IENIWIRF.js.map
