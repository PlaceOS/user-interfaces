import "./chunk-RQBZITXC.js";

// apps/workplace/src/environments/settings.schema.json
var type = "object";
var description = "Customisable settings for the workplace app";
var properties = {
  staff_search_exclude_guests: {
    type: "boolean",
    default: true,
    description: "Exclude Microsoft Entra Guest accounts from staff directory searches: the Directory page, Explore search, colleague search and single-person host fields. Set false to include directory guests. Multi-person attendee pickers keep directory guests eligible. Does not affect basic_user_search or PlaceOS visitor records."
  },
  short_name: {
    type: "string",
    description: "Short name for the application"
  },
  sentry_dsn: {
    type: "string",
    description: "Connector string for setting up Sentry. Defaults to the PlaceOS project. An empty string turns off Sentry. Read when the app starts, so zone metadata does not change it."
  },
  sentry_traces_sample_rate: {
    type: "number",
    minimum: 0,
    maximum: 1,
    description: "Share of page loads and navigations that Sentry traces, from 0 to 1. Defaults to 0.1, or 1 in builds other than production."
  },
  sentry_replays_session_sample_rate: {
    type: "number",
    minimum: 0,
    maximum: 1,
    description: "Share of sessions that Sentry Replay records, from 0 to 1. Defaults to 0."
  },
  sentry_replays_on_error_sample_rate: {
    type: "number",
    minimum: 0,
    maximum: 1,
    description: "Share of sessions with an error that Sentry Replay records, from 0 to 1. Defaults to 0, or 1 in builds other than production."
  },
  show_changelog: {
    type: "boolean",
    description: "Whether the version in user controls links to the changelog modal"
  },
  environment_bar: {
    type: "string",
    description: "CSS colour for thin environment identifier bars shown at the top and bottom of the app. Leave unset to hide the bars."
  },
  menu_embeds: {
    type: "array",
    description: "Additional menu items that open third-party URLs embedded in the app.",
    items: { $ref: "#/$defs/menu_embed" }
  },
  banner: {
    type: "object",
    description: "Details for a dismissable banner shown at the top of the app",
    properties: {
      id: {
        type: "string",
        description: "Unique identifier for the banner. Used to remember whether the user has dismissed it"
      },
      type: {
        type: "string",
        enum: ["info", "warn", "error"],
        enumNames: ["Information", "Warning", "Error"],
        description: "Type of banner to display. Affects the banner colour. Defaults to info"
      },
      content: {
        type: "string",
        description: "Message content to display in the banner. The banner is hidden when this is empty"
      }
    }
  },
  show_presence_indicators: {
    type: "boolean",
    description: "Whether presence indicator icons are shown on spaces with presence sensors"
  },
  feature_groups: {
    type: "object",
    description: "Mapping of feature names to the user groups that can use them. Features not in the mapping are available to all users",
    additionalProperties: {
      type: "array",
      items: { type: "string" }
    }
  },
  hide_global_search_items: {
    type: "array",
    description: "Result types to hide from the global search",
    items: {
      type: "string",
      enum: [
        "contacts",
        "desks",
        "emergency_contacts",
        "features",
        "mapspeople",
        "points_of_interest",
        "spaces",
        "users"
      ]
    }
  },
  department_map: {
    type: "object",
    description: "Mapping of desk department IDs to display names for desk tooltips on the explore map",
    additionalProperties: { type: "string" }
  },
  default_building: {
    type: "string",
    description: "Zone ID of the building selected when the user has no saved building"
  },
  use_imperial_units: {
    type: "boolean",
    description: "Whether zone temperatures are shown in Fahrenheit instead of Celsius"
  },
  catering: {
    type: "object",
    description: "Catering settings",
    properties: {
      backend: {
        type: "string",
        enum: ["native", "external"],
        enumNames: ["Native", "External"],
        description: "Catering system. `native` uses PlaceOS menus. `external` uses the external catering driver bound to the building"
      }
    }
  },
  catering_provider: {
    type: "string",
    description: "Caterer whose menu items are shown in the catering order form. Leave empty to show all caterers"
  },
  support_email: {
    type: "string",
    description: "Email address that receives support tickets. Defaults to support@place.tech"
  },
  support_issue_types: {
    type: "array",
    description: "Issue type options for support tickets. Each item is a string or an object with a `name`",
    items: {
      type: ["string", "object"]
    }
  },
  external_support_url: {
    type: "string",
    description: "URL opened by the support action instead of the support ticket form"
  },
  help: {
    type: "array",
    description: "Links shown in the help menu of the user controls. Defaults to 4 PlaceOS links",
    items: {
      type: "object",
      required: ["name"],
      properties: {
        name: {
          type: "string",
          description: "Display name for the link"
        },
        link: {
          type: "string",
          description: "URL that the link opens"
        },
        icon: { $ref: "#/$defs/icon" }
      }
    }
  },
  bookings: {
    type: "object",
    description: "General booking behaviour settings",
    properties: {
      force_current_user_for_booking_rules: {
        type: "boolean",
        description: "Whether booking rule checks should always use the signed-in user as the host, even when booking on behalf of someone else."
      },
      assigned_resource_booking: {
        type: "string",
        enum: ["allow", "deny", "other_only"],
        enumNames: [
          "Allow",
          "Deny",
          "Only when booking for others"
        ],
        default: "other_only",
        description: "Controls booking for users with an assigned desk, parking space, or locker. Allow permits all bookings, deny blocks booking, and other_only permits booking only on behalf of another user. Override per type under app.<type>s.* (e.g. app.desks.*)."
      },
      no_approval: {
        type: "boolean",
        description: "Whether new bookings should skip the approval process and be created in the approved state"
      },
      all_day_default: {
        type: "boolean",
        description: "Whether the all day option is on by default for new bookings"
      },
      allowed_daily_visitor_count: {
        type: "number",
        description: "Maximum number of visitor invites allowed for a single day"
      },
      multiple_visitors: {
        type: "boolean",
        description: "Whether a visitor invite can include multiple visitors"
      },
      allowed_daily_desk_count: {
        type: "number",
        description: "Number of desk bookings a user can make for a single day. `0` for unlimited. Defaults to 1"
      },
      allowed_daily_parking_count: {
        type: "number",
        description: "Number of parking bookings a user can make for a single day. `0` for unlimited. Defaults to 1"
      },
      allowed_daily_locker_count: {
        type: "number",
        description: "Number of locker bookings a user can make for a single day. `0` for unlimited. Defaults to 1"
      },
      all_day_period: {
        $ref: "#/$defs/bookable_hours"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether the all day option is available in resource booking flows. Override per type under app.<type>s.*"
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can make bookings on behalf of other users. Override per type under app.<type>s.*"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether users can make bookings on behalf of anyone, including external users. Override per type under app.<type>s.*"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of duration options, in minutes, to offer in booking duration selection. Override per type under app.<type>s.*",
        items: { type: "number" }
      },
      duration_step: {
        type: "number",
        description: "Step, in minutes, between generated duration options. Defaults to 15. Override per type under app.<type>s.*"
      },
      has_assets: {
        type: "boolean",
        description: "Whether asset requests are available in resource booking flows. Override per type under app.<type>s.*"
      },
      max_duration: {
        type: "number",
        description: "Maximum booking duration in minutes. Override per type under app.<type>s.*"
      },
      min_duration: {
        type: "number",
        description: "Minimum booking duration in minutes. Override per type under app.<type>s.*"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether booking times should be displayed and booked using the building's timezone. Override per type under app.<type>s.*"
      }
    }
  },
  visitors: {
    type: "object",
    description: "Visitor invite settings. These override the matching bookings settings",
    properties: {
      allow_all_day: {
        type: "boolean",
        description: "Whether the all-day option is available for visitor invites. Overrides app.bookings.allow_all_day"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can invite visitors on behalf of another internal host. Overrides app.bookings.can_book_for_others"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether users can invite visitors on behalf of any host, including external users. Overrides app.bookings.can_book_for_anyone"
      },
      min_duration: {
        type: "number",
        description: "Minimum visitor invite duration in minutes. Overrides app.bookings.min_duration. Defaults to 30"
      },
      max_duration: {
        type: "number",
        description: "Maximum visitor invite duration in minutes. Overrides app.bookings.max_duration. Defaults to 180"
      },
      duration_step: {
        type: "number",
        description: "Step, in minutes, between visitor invite duration options. Overrides app.bookings.duration_step. Defaults to 15"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of duration options, in minutes, for visitor invites. Overrides app.bookings.custom_duration_options",
        items: { type: "number" }
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      show_calendar_links: {
        type: "boolean",
        description: "Whether add to calendar links are shown on the visitor invite success view"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether visitor invite times use the building's timezone. Overrides app.bookings.use_building_timezone"
      },
      allow_international: {
        type: "boolean",
        description: "Whether an International checkbox is shown for each visitor"
      },
      allow_visitor_internal_or_external: {
        type: "boolean",
        description: "Whether each invited visitor can be marked internal or external"
      },
      allow_pass_number: {
        type: "boolean",
        description: "Whether a pass number field is shown for each visitor"
      }
    }
  },
  events: {
    type: "object",
    description: "Data associated with meeting booking flow",
    properties: {
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      hide_nearby_desks: {
        type: "boolean",
        description: "Whether to hide the book nearby desks action on the meeting success view"
      },
      all_day_period: {
        $ref: "#/$defs/bookable_hours"
      },
      force_current_user_for_booking_rules: {
        type: "boolean",
        description: "Whether meeting room booking rule checks should always use the signed-in user as the host, even when booking on behalf of someone else."
      },
      multiple_spaces: {
        type: "boolean",
        description: "Whether users can book multiple spaces in a single meeting"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can create meetings on behalf of another host"
      },
      has_assets: {
        type: "boolean",
        description: "Whether asset requests are available in the meeting booking flow"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether the all day option is available for meeting bookings"
      },
      hide_notes: {
        type: "boolean",
        description: "Whether to hide the notes field on the meeting form"
      },
      hide_attendees: {
        type: "boolean",
        description: "Whether to hide the attendees field on the meeting form"
      },
      booking_unavailable: {
        type: "boolean",
        description: "Whether room booking is unavailable. When true, submitting the meeting form opens a modal with a link to the alternate booking method instead of creating the event"
      },
      allow_externals: {
        type: "boolean",
        description: "Whether external (non-directory) attendees can be added to meetings"
      },
      allow_international: {
        type: "boolean",
        description: "Whether each attendee can be flagged as international on the meeting form"
      },
      allow_attendee_internal_or_external: {
        type: "boolean",
        description: "Whether each attendee can be marked internal or external on the meeting form"
      },
      allow_recurrence: {
        type: "boolean",
        description: "Whether recurring meetings can be created"
      },
      allow_daily_allday_recurrence: {
        type: "boolean",
        description: "Whether daily recurrence is allowed for all day meetings"
      },
      allow_online_meetings: {
        type: "boolean",
        description: "Whether the online meeting option is available on the meeting form"
      },
      allow_multiday: {
        type: "boolean",
        description: "Whether meetings are allowed to span multiple days"
      },
      no_standalone: {
        type: "boolean",
        description: "Whether meetings must include at least one room. When true, submitting a meeting without a space selected shows an error"
      },
      strict_capacity_check: {
        type: "boolean",
        description: "Whether the attendee count is strictly limited by the total capacity of the selected spaces"
      },
      use_bookings: {
        type: "boolean",
        description: "Whether room meetings are managed using the PlaceOS bookings API instead of calendar events"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether meeting times should be displayed and booked using the building's timezone"
      },
      allowed_future_days: {
        type: "number",
        description: "Number of days ahead that a meeting can be booked. Defaults to 180"
      },
      min_duration: {
        type: "number",
        description: "Minimum meeting duration in minutes. Defaults to 30"
      },
      max_duration: {
        type: "number",
        description: "Maximum meeting duration in minutes. Defaults to 480"
      },
      duration_step: {
        type: "number",
        description: "Step, in minutes, between meeting duration options. Defaults to 15"
      },
      default_duration: {
        type: "number",
        description: "Default duration for new meetings in minutes. Defaults to 60"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of duration options, in minutes, for meetings",
        items: { type: "number" }
      },
      setup: {
        type: "number",
        description: "Default setup time for new meetings in minutes"
      },
      breakdown: {
        type: "number",
        description: "Default breakdown time for new meetings in minutes"
      },
      room_as_host: {
        type: "boolean",
        description: "Whether the first selected room is set as the meeting host"
      },
      force_host: {
        type: "string",
        description: "Email of the user set as the host of every new meeting. Takes priority over room_as_host"
      },
      hide_features: {
        type: "array",
        description: "Space features to hide from the space filters",
        items: { type: "string" }
      },
      no_space_resource: {
        type: "string",
        description: "ID of the space added to a meeting when the user selects no space"
      },
      catering_notes_required: {
        type: "boolean",
        description: "Whether catering orders on a meeting need notes"
      }
    }
  },
  desks: {
    type: "object",
    description: "Data associated wth desk booking flow",
    properties: {
      use_assets: {
        type: "boolean",
        description: "Whether desk resources are read through the assets API instead of Zone metadata"
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      hide_reason: {
        type: "boolean",
        description: "Whether to disable ability for user to set a reason for desk booking"
      },
      can_book_lockers: {
        type: "boolean",
        description: "Whether users can book a locker as part of the desk booking flow"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can book desks on behalf of other users. Overrides app.bookings.can_book_for_others"
      },
      allow_groups: {
        type: "boolean",
        description: "Whether group desk bookings are allowed"
      },
      allow_time_changes: {
        type: "boolean",
        description: "Whether users can change the time of desk bookings"
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether the all day option is available for desk bookings. Overrides app.bookings.allow_all_day"
      },
      auto_allocation: {
        type: "boolean",
        description: "Whether desks are automatically allocated instead of being selected by the user"
      },
      show_calendar_links: {
        type: "boolean",
        description: "Whether add to calendar links are shown on the desk booking success view"
      },
      allow_recurrence: {
        type: "boolean",
        description: "Whether recurring desk bookings are allowed"
      },
      default_select_as_map: {
        type: "boolean",
        description: "Whether the desk selection modal defaults to the map view instead of the list view"
      },
      default_duration: {
        type: "number",
        description: "Default duration for desk bookings in minutes"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of duration options, in minutes, for desk bookings. Overrides app.bookings.custom_duration_options",
        items: { type: "number" }
      },
      duration_step: {
        type: "number",
        description: "Step, in minutes, between duration options for desk bookings. Overrides app.bookings.duration_step. Defaults to 15"
      },
      has_assets: {
        type: "boolean",
        description: "Whether asset requests are available in the desk booking flow. Overrides app.bookings.has_assets"
      },
      max_duration: {
        type: "number",
        description: "Maximum desk booking duration in minutes. Overrides app.bookings.max_duration. Defaults to 480"
      },
      min_duration: {
        type: "number",
        description: "Minimum desk booking duration in minutes. Overrides app.bookings.min_duration. Defaults to 30"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether desk booking times should use the building's timezone. Overrides app.bookings.use_building_timezone"
      },
      available_period: {
        type: "number",
        description: "Number of days ahead available in the desk date selector. Defaults to 90"
      },
      auto_checkin: {
        type: "boolean",
        description: "Whether desk bookings are checked in when the desk detects a person"
      },
      height_enabled: {
        type: "boolean",
        description: "Whether desk height controls are shown"
      },
      allow_multiple: {
        type: "boolean",
        description: "Whether users can select more than one desk in the desk flow"
      },
      enable_maps: {
        type: "boolean",
        description: "Whether desks can be booked from the explore map. Defaults to `true`"
      },
      show_users: {
        type: "boolean",
        description: "Whether desk tooltips show the names of desk users. Defaults to `true`"
      }
    }
  },
  parking: {
    type: "object",
    description: "Data associated with the parking booking and request flows",
    properties: {
      allow_recurrence: {
        type: "boolean",
        description: "Whether multi-day recurrence options should be available in parking flows"
      },
      show_waitlist: {
        type: "boolean",
        description: "Whether unallocated parking bookings within the active waitlist week are shown as waitlisted. Defaults to `true`"
      },
      waitlist_week_start: {
        $ref: "#/$defs/weekly_boundary",
        description: "Day and time at which the active parking waitlist week starts. Defaults to Friday at 18:00"
      },
      request_submission_notes_html: {
        type: "string",
        description: "Optional sanitized HTML content shown in the parking request summary and submission section."
      },
      request_shift_options: {
        type: "array",
        description: "Shift presets shown in the parking request flow. Each preset can optionally be limited to specific user groups. The custom shift option is always shown separately.",
        items: { $ref: "#/$defs/parking_request_shift_option" }
      },
      auto_approved_groups: {
        type: "array",
        description: "List of user group names that are auto-approved for parking requests. Users in these groups will not see the approver group selector.",
        items: { type: "string" }
      },
      request_types: {
        type: "array",
        description: "Request type options shown in the parking request flow. Each item requires an `id` or `value` and a `name` or `label`. Optional `description`, `badge`, and `forced_time` fields. Defaults to standard, special, and after_hours types.",
        items: { $ref: "#/$defs/parking_request_type" }
      },
      request_space_restrictions: {
        type: "array",
        description: "Space restriction options shown in the parking request flow. If this list is empty, the field is hidden.",
        items: { $ref: "#/$defs/identity" }
      },
      extra_space_restrictions: {
        type: "array",
        description: "Additional space restriction options shown as on/off toggles in the parking request flow. Multiple toggles can be enabled at once. Each item requires an `id` and a `name` (translation key or label).",
        items: { $ref: "#/$defs/identity" }
      },
      vehicle_types: {
        type: "array",
        description: "Vehicle type options shown in the parking request flow. Defaults to car, bike, van, truck, and other.",
        items: { $ref: "#/$defs/identity" }
      },
      hidden_buildings: {
        type: "array",
        description: "List of building (zone) IDs to hide from the location options in the parking request flow. Buildings without any levels tagged 'parking' are always hidden.",
        items: { type: "string" }
      },
      hide_prefer_toggle: {
        type: "boolean",
        description: "Whether to hide the 'Prefer booked location first' toggle in the location preference section of the parking request flow."
      },
      hide_custom_shift: {
        type: "boolean",
        description: "Whether to hide the custom option from the shift selection dropdown in the parking request flow."
      },
      hide_selected_space: {
        type: "boolean",
        description: "Whether to hide selected parking space names in booking cards and booking detail modals."
      },
      hide_availability_counter: {
        type: "boolean",
        description: "Whether to hide the parking availability counter shown next to the selected location or level."
      },
      require_plate_number: {
        type: "boolean",
        description: "Whether the plate number/registration field is mandatory in the parking request flow."
      },
      require_space_restriction: {
        type: "boolean",
        description: "Whether users must select a parking space restriction in the parking request flow. Has no effect when `request_space_restrictions` is empty."
      },
      show_special_needs: {
        type: "boolean",
        description: "Whether the special needs reason and document fields show to each user who selects the `special` request type. When `false`, only parking users with the special needs flag see them."
      },
      show_status_details: {
        type: "boolean",
        description: "Whether the explore parking tooltip should show availability status details such as status text, assigned users, and plate numbers."
      },
      allow_all_day: {
        type: "boolean",
        description: "Whether the all day option is available for parking bookings. Overrides app.bookings.allow_all_day"
      },
      available_period: {
        type: "number",
        description: "Number of days into the future that parking can be booked. Defaults to 7"
      },
      bookable_hours: {
        $ref: "#/$defs/bookable_hours"
      },
      can_book_for_others: {
        type: "boolean",
        description: "Whether users can book parking on behalf of other users. Overrides app.bookings.can_book_for_others"
      },
      can_book_for_anyone: {
        type: "boolean",
        description: "Whether users can book parking on behalf of anyone, including external users. Overrides app.bookings.can_book_for_anyone"
      },
      custom_duration_options: {
        type: "array",
        description: "Custom list of duration options, in minutes, for parking bookings. Overrides app.bookings.custom_duration_options",
        items: { type: "number" }
      },
      max_duration: {
        type: "number",
        description: "Maximum parking booking duration in minutes. Overrides app.bookings.max_duration. Defaults to 480"
      },
      min_duration: {
        type: "number",
        description: "Minimum parking booking duration in minutes. Overrides app.bookings.min_duration. Defaults to 30"
      },
      show_calendar_links: {
        type: "boolean",
        description: "Whether add to calendar links are shown on the parking booking success view"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether parking booking times should use the building's timezone. Overrides app.bookings.use_building_timezone"
      },
      enable_maps: {
        type: "boolean",
        description: "Whether parking spaces can be booked from the explore map. Defaults to `true`"
      },
      show_users: {
        type: "boolean",
        description: "Whether the explore map parking tooltip shows the name of the user"
      },
      restrict_home_location: {
        type: "boolean",
        description: "Whether users are stopped from booking parking in the building of their assigned desk"
      },
      hide_user: {
        type: "boolean",
        description: "Whether the parking select map hides the users of parking spaces. Reads the legacy parkings.hide_user when not set"
      }
    }
  },
  spaces: {
    type: "object",
    description: "Data associated with spaces rendering",
    properties: {
      show_images: {
        type: "boolean",
        description: "Whether UI should render images associated with the space"
      }
    }
  },
  explore: {
    type: "object",
    description: "Data asscoiated with map rendering",
    properties: {
      wayfinding: {
        type: "boolean",
        description: "Whether wayfinding is on: directions to places on the map, across levels by lift or stairs. Levels need wayfinding data, made in Concierge Map Management. Defaults to `false`"
      },
      colors: {
        type: "object",
        description: "Mapping of keys to their color values. Keys are usual in the format `<type>-<status>`",
        additionalProperties: { type: "string" }
      },
      legend: {
        type: "array",
        description: "Legend entries for the explore map. Each entry is a `[name, colour]` pair",
        items: {
          type: "array",
          items: { type: "string" },
          minItems: 2,
          maxItems: 2
        }
      },
      show_legend: {
        type: "boolean",
        description: "Whether to show the legend on the explore map"
      },
      hide_zones: {
        type: "boolean",
        description: "Whether to hide the areas toggle on the explore map"
      },
      hide_devices: {
        type: "boolean",
        description: "Whether to hide the devices toggle on the explore map"
      },
      hide_sensors: {
        type: "boolean",
        description: "Whether to hide the sensors toggle on the explore map"
      },
      use_zone_polygons: {
        type: "boolean",
        description: "Whether zones should be rendered on the map using their polygon data"
      },
      cisco_maps: {
        type: "object",
        description: "Configuration for connecting to Cisco Spaces maps",
        properties: {
          script: {
            type: "string",
            description: "URL of the Cisco Spaces digital map script to load"
          },
          api_endpoint: {
            type: "string",
            description: "API endpoint for Cisco Spaces requests"
          },
          access_token: {
            type: "string",
            description: "API key used for Cisco Spaces API requests"
          },
          enabled: {
            type: "boolean",
            description: "Whether to use Cisco Spaces maps instead of the default interactive SVG maps"
          }
        }
      },
      disable: {
        type: "array",
        description: "Map feature groups to disable for every map view. The explore map also hides the Areas, Devices and Sensors toggles of these groups. A comma-separated string is also accepted",
        items: { type: "string" }
      },
      disable_actions: {
        type: "array",
        description: "Map feature groups whose actions are disabled. A comma-separated string is also accepted",
        items: { type: "string" }
      },
      disable_features: {
        type: "array",
        description: "Map feature groups whose features are disabled. A comma-separated string is also accepted",
        items: { type: "string" }
      },
      disable_labels: {
        type: "array",
        description: "Map feature groups whose labels are disabled. A comma-separated string is also accepted",
        items: { type: "string" }
      },
      disable_styles: {
        type: "array",
        description: "Map feature groups whose styles are disabled. A comma-separated string is also accepted",
        items: { type: "string" }
      },
      show_zone_labels: {
        type: "boolean",
        description: "Whether zone labels are shown on the explore map"
      },
      show_zone_sensor_info: {
        type: "boolean",
        description: "Whether zone labels include sensor information"
      },
      area_count_key: {
        type: "string",
        description: "Zone data key used as the people count for an area. Defaults to `count`"
      },
      hide_device_fields: {
        type: "array",
        description: "Fields to hide from device info tooltips",
        items: {
          type: "string",
          enum: [
            "mac",
            "manufacturer",
            "os",
            "ssid",
            "username",
            "user"
          ]
        }
      },
      show_booking_qr: {
        type: "boolean",
        description: "Whether selecting a space on the map shows a booking QR code instead of the booking modal"
      },
      show_event_details: {
        type: "boolean",
        description: "Whether space tooltips show meeting details. Defaults to `true`"
      }
    }
  },
  name: {
    type: "string",
    description: "Name of the application. Used in the browser page title"
  },
  logo_light: {
    type: ["string", "object"],
    description: "Logo shown in the top bar when using the light theme. Either an image URL or an icon object with a `src` property"
  },
  logo_dark: {
    type: ["string", "object"],
    description: "Logo shown in the top bar when using the dark theme. Either an image URL or an icon object with a `src` property"
  },
  locales: {
    type: "array",
    description: "List of locales available in the language selector",
    items: {
      type: "object",
      required: ["id", "name"],
      properties: {
        id: {
          type: "string",
          description: "Locale code e.g. `en-AU`"
        },
        name: {
          type: "string",
          description: "Display name for the language. Supports translation keys"
        },
        local: {
          type: "string",
          description: "Name of the language in that language"
        },
        flag: {
          type: "string",
          description: "Emoji flag displayed next to the language name"
        }
      }
    }
  },
  features: {
    type: "array",
    description: "List of feature flags controlling which sections of the app are available e.g. `spaces`, `desks`, `explore`, `parking`, `help`, `schedule`, `lockers`, `visitor-invite`, `group-events`",
    items: { type: "string" }
  },
  currency: {
    type: "string",
    description: "Currency code used when displaying prices"
  },
  default_route: {
    type: "string",
    description: "Route to redirect users to when entering the application"
  },
  use_geolocation: {
    type: "boolean",
    description: "Whether to use the device's geolocation to select the closest building on load"
  },
  use_24_hour_time: {
    type: "boolean",
    description: "Whether times should be displayed using a 24 hour clock"
  },
  new_features: {
    type: "boolean",
    description: "Whether new feature hints should be shown in the UI"
  },
  use_legacy_flows: {
    type: "boolean",
    description: "Whether the home page and the desk, meeting and visitor booking flows use their legacy versions"
  },
  basic_user_search: {
    type: "boolean",
    description: "Whether colleague search should use basic user directory queries instead of the staff search API"
  },
  allow_dark_mode: {
    type: "boolean",
    description: "Whether users are allowed to switch the application to the dark theme"
  },
  auto_release: {
    type: "object",
    description: "Settings for prompting users who are not in the office to release their upcoming resource bookings. Per resource type overrides can be set using `<type>_time_before` and `<type>_time_after` keys",
    properties: {
      time_before: {
        type: "number",
        description: "Minutes before the booking start time to begin prompting the user. Capped at 60"
      },
      time_after: {
        type: "number",
        description: "Minutes after the booking start time that the booking is released if not kept"
      },
      resources: {
        type: "array",
        description: "Booking types that auto release applies to e.g. `desk`, `parking`",
        items: {
          type: "string",
          enum: ["desk", "parking", "locker", "visitor"],
          enumNames: ["Desk", "Parking", "Locker", "Visitor"]
        }
      },
      all_day_start: {
        type: "number",
        description: "Hour of the day used as the start time for all day bookings when checking for release"
      }
    }
  },
  colleagues_require_auth: {
    type: "boolean",
    description: "Whether colleague search requires querying the user directory as an authenticated user. When `false`, the staff search API is used instead"
  },
  global_search: {
    type: "boolean",
    description: "Whether the global search bar is shown in the top bar. Defaults to enabled"
  },
  sidebar_nav: {
    type: "boolean",
    description: "Whether a sidebar at the left of the app replaces the top bar. Small screens keep the top bar. Defaults to disabled"
  },
  group_events_calendar: {
    type: "string",
    description: "ID (email) of the calendar used to list group events"
  },
  idle_timeout: {
    type: "number",
    description: "Minutes of user inactivity on the legacy meeting form before prompting to discard changes. Defaults to 5"
  },
  use_region: {
    type: "boolean",
    description: "Whether locker listings should be scoped to the active region instead of the active building"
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
    description: "First day of the week for schedule and calendar views. `0` is Sunday through `6` for Saturday"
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
  },
  chat: {
    type: "object",
    description: "Settings for the global chat widget",
    properties: {
      enabled: {
        type: "boolean",
        description: "Whether the global chat widget is shown in the app"
      }
    }
  },
  schedule: {
    type: "object",
    description: "Settings for the schedule page",
    properties: {
      use_websocket: {
        type: "boolean",
        description: "Legacy. Source schedule events from a websocket binding instead of the API. Superseded by `event_sources`"
      },
      use_driver: {
        type: "boolean",
        description: "Legacy. Source schedule events from the bookings driver. Superseded by `event_sources`"
      },
      event_sources: {
        type: "array",
        description: "List of sources to load schedule events from. Overrides the legacy `use_driver` and `use_websocket` settings",
        items: {
          type: "string",
          enum: ["api", "driver", "ws"],
          enumNames: ["API", "Driver", "WebSocket"]
        }
      }
    }
  },
  users: {
    type: "object",
    description: "Settings for the user directory listing",
    properties: {
      show_avatars: {
        type: "boolean",
        description: "Whether to show user avatars in the directory user list"
      },
      min_search_length: {
        type: "number",
        description: "Minimum number of characters required before performing a directory search. Defaults to 3"
      }
    }
  },
  lockers: {
    type: "object",
    description: "Data associated with the locker booking flow",
    properties: {
      allow_all_day: {
        type: "boolean",
        description: "Whether the all day option is available for locker bookings. Overrides app.bookings.allow_all_day"
      },
      allow_time_changes: {
        type: "boolean",
        description: "Whether users can change the time of locker bookings. Defaults to enabled"
      },
      disabled_date_select: {
        type: "boolean",
        description: "Whether date and time selection is disabled on the locker form"
      },
      disabled_start_time: {
        type: "boolean",
        description: "Whether start time selection is disabled on the locker form"
      },
      hide_end_time: {
        type: "boolean",
        description: "Whether to hide the end time field on the locker form"
      },
      max_duration: {
        type: "number",
        description: "Maximum locker booking duration in minutes. Overrides app.bookings.max_duration. Defaults to 480"
      },
      show_calendar_links: {
        type: "boolean",
        description: "Whether add to calendar links are shown on the locker booking success view"
      },
      use_building_timezone: {
        type: "boolean",
        description: "Whether locker booking times should use the building's timezone. Overrides app.bookings.use_building_timezone"
      },
      hide_user: {
        type: "boolean",
        description: "Whether the locker select map hides the users of lockers"
      }
    }
  },
  virtual_concierge: {
    type: "object",
    description: "Data associated with virtual concierge rendering",
    properties: {
      url: {
        type: "string",
        description: "URL of the virtual concierge page to embed. The button is hidden when this is empty."
      },
      icon: {
        type: "string",
        description: "URL of the image for the virtual concierge button. A default icon shows when this is empty."
      },
      display: {
        type: "string",
        enum: ["fullscreen", "sidebar"],
        description: "How the virtual concierge embed opens from workplace pages."
      },
      side: {
        type: "string",
        enum: ["left", "right"],
        description: "Which side of the screen the virtual concierge sidebar opens on when sidebar display is enabled."
      }
    }
  }
};
var $defs = {
  weekly_boundary: {
    type: "object",
    description: "A weekly day and wall-clock time boundary",
    required: ["day", "hour", "minute"],
    properties: {
      day: {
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
        description: "Day of the week. `0` is Sunday through `6` for Saturday"
      },
      hour: {
        type: "number",
        minimum: 0,
        maximum: 23,
        description: "Hour of the day in 24-hour time"
      },
      minute: {
        type: "number",
        minimum: 0,
        maximum: 59,
        description: "Minute of the hour"
      }
    }
  },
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
  menu_embed: {
    type: "object",
    required: ["id", "name", "url"],
    properties: {
      id: {
        type: "string",
        description: "Unique URL-safe identifier for the menu item."
      },
      name: {
        type: "string",
        description: "Display name for the menu item."
      },
      url: {
        type: "string",
        description: "Third-party URL to embed in an iframe."
      },
      external: {
        type: "boolean",
        description: "Open the URL as an external link instead of embedding it in the app."
      },
      icon: {
        type: "string",
        description: "Material Symbols icon name to show in the top menu. Defaults to `open_in_browser`."
      }
    }
  },
  icon: {
    type: "object",
    required: ["type"],
    properties: {
      type: {
        type: "string",
        enum: ["img", "icon"],
        enumNames: ["Image", "Icon"],
        description: "Type of icon to render. Either `img` or `icon`"
      },
      src: {
        type: "string",
        description: "URL of the image icon to display"
      },
      class: {
        type: "string",
        description: "CSS class to apply to icon container element"
      },
      content: {
        type: "string",
        description: "Content to add to the icon container element"
      }
    }
  },
  identity: {
    type: "object",
    required: ["id", "name"],
    properties: {
      id: {
        type: "string",
        description: "Unique identifier for this object"
      },
      name: {
        type: "string",
        description: "Display string for the object"
      }
    }
  },
  parking_request_type: {
    type: "object",
    anyOf: [
      { required: ["id", "name"] },
      { required: ["value", "label"] }
    ],
    properties: {
      id: {
        type: "string",
        description: "Unique value identifying this request type"
      },
      value: {
        type: "string",
        description: "Unique value identifying this request type"
      },
      name: {
        type: "string",
        description: "Display label for the request type. Supports translation keys."
      },
      label: {
        type: "string",
        description: "Display label for the request type. Supports translation keys."
      },
      description: {
        type: "string",
        description: "Description text shown below the label. Supports translation keys."
      },
      badge: {
        type: "string",
        description: "Optional badge text shown alongside the request type. Supports translation keys."
      },
      groups: {
        type: "array",
        description: "Optional list of user groups that can see this request type. If empty or omitted, the type is visible to all users.",
        items: { type: "string" }
      },
      book_as: {
        type: "string",
        enum: ["internals", "externals", "both"],
        enumNames: [
          "Internal users",
          "External users",
          "Internal and external users"
        ],
        description: "Optional host selection mode for this request type. When omitted or invalid, the host field is hidden."
      },
      forced_time: {
        $ref: "#/$defs/parking_request_time_window",
        description: "Optional fixed start and end time for this request type. When set, the shift picker is hidden and the form time is locked to this range."
      }
    }
  },
  parking_request_time_window: {
    type: "object",
    required: ["start_time", "end_time"],
    properties: {
      start_time: {
        type: "number",
        description: "Start time in minutes from midnight"
      },
      end_time: {
        type: "number",
        description: "End time in minutes from midnight"
      }
    }
  },
  parking_request_shift_option: {
    type: "object",
    required: ["id", "name", "start_time", "end_time"],
    properties: {
      id: {
        type: "string",
        description: "Unique identifier for the shift preset. `custom` is reserved and added automatically."
      },
      name: {
        type: "string",
        description: "Display string for the shift preset"
      },
      start_time: {
        type: "number",
        description: "Shift start time in minutes from midnight"
      },
      end_time: {
        type: "number",
        description: "Shift end time in minutes from midnight"
      },
      groups: {
        type: "array",
        description: "Optional list of user groups that can see this shift preset. If empty or omitted, the preset is visible to all users.",
        items: { type: "string" }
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
//# debugId=1380908f-7554-5c3c-ba5e-dc4ef6ae70b0
//# sourceMappingURL=settings.schema-BIZJKQSI.js.map
