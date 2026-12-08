import { HashMap, predictableRandomInt } from '@placeos/common';
import { addDays, getUnixTime, subDays } from 'date-fns';
import {
    MOCK_PAGE_SIZE,
    mockId,
    persist,
    registerMockEndpoint,
} from '../session';
import { MOCK_SPACES } from './spaces.data';
import { ACTIVE_USER, MOCK_STAFF } from './users.data';
import { MOCK_BUILDINGS, MOCK_LEVELS, MOCK_ZONES } from './zone.data';

// Content Categories and Types
export const CONTENT_CATEGORIES = [
    { id: 'announcements', name: 'Announcements', color: '#FF5722' },
    { id: 'events', name: 'Events & Meetings', color: '#2196F3' },
    { id: 'wayfinding', name: 'Wayfinding', color: '#4CAF50' },
    { id: 'emergency', name: 'Emergency', color: '#F44336' },
    { id: 'corporate', name: 'Corporate Updates', color: '#673AB7' },
    { id: 'wellness', name: 'Wellness & Safety', color: '#FF9800' },
    { id: 'social', name: 'Social & Community', color: '#E91E63' },
    { id: 'weather', name: 'Weather & External', color: '#607D8B' },
];

export const MEDIA_TYPES = [
    'image',
    'video',
    'html',
    'text',
    'slideshow',
    'live_feed',
    'weather',
    'calendar',
];

export const DISPLAY_ORIENTATIONS = ['landscape', 'portrait', 'square'];
export const DISPLAY_RESOLUTIONS = [
    '1920x1080',
    '1080x1920',
    '3840x2160',
    '2160x3840',
    '1366x768',
    '768x1366',
];

// Mock Content Templates
const CONTENT_TEMPLATES = [
    {
        category: 'announcements',
        title: 'Weekly Office Updates',
        description: 'Important announcements and office news',
        content: {
            headline: 'This Week in the Office',
            items: [
                'New parking guidelines effective Monday',
                'Kitchen renovation completed on Level 2',
                'Fire drill scheduled for Thursday 2PM',
                'Coffee machine maintenance this Friday',
            ],
        },
        duration: 15000, // 15 seconds
    },
    {
        category: 'events',
        title: "Today's Meetings",
        description: 'Real-time meeting room schedule display',
        content: {
            template: 'meeting_schedule',
            refresh_interval: 300000, // 5 minutes
            show_next_hours: 8,
        },
        duration: 30000, // 30 seconds
    },
    {
        category: 'wayfinding',
        title: 'Building Directory',
        description: 'Interactive building navigation',
        content: {
            floors: [
                {
                    level: 'Ground',
                    departments: ['Reception', 'Cafe', 'Security'],
                },
                {
                    level: 'Level 1',
                    departments: ['Engineering', 'Product', 'Design'],
                },
                { level: 'Level 2', departments: ['Sales', 'Marketing', 'HR'] },
                {
                    level: 'Level 3',
                    departments: ['Finance', 'Legal', 'Executive'],
                },
            ],
            emergency_exits: [
                'North Stairwell',
                'South Stairwell',
                'Main Elevator',
            ],
        },
        duration: 0, // Interactive - no auto advance
    },
    {
        category: 'emergency',
        title: 'Emergency Procedures',
        description: 'Safety information and emergency contacts',
        content: {
            type: 'emergency_info',
            contacts: [
                { role: 'Emergency', number: '000' },
                { role: 'Building Security', number: '1234' },
                { role: 'First Aid', number: '5678' },
            ],
            assembly_point: 'Car Park Level 1',
            procedures: [
                'Stay calm and follow instructions',
                'Use stairs, not elevators',
                'Proceed to assembly point',
                'Wait for all-clear signal',
            ],
        },
        duration: 45000, // 45 seconds
    },
    {
        category: 'corporate',
        title: 'Company Performance Dashboard',
        description: 'Key metrics and achievements',
        content: {
            metrics: [
                { label: 'Projects Delivered', value: '127', trend: '+12%' },
                { label: 'Client Satisfaction', value: '94%', trend: '+3%' },
                { label: 'Team Members', value: '850', trend: '+15%' },
                { label: 'Offices Worldwide', value: '12', trend: 'stable' },
            ],
            achievement: 'Certified Great Place to Work 2024',
        },
        duration: 20000, // 20 seconds
    },
    {
        category: 'wellness',
        title: 'Wellness Tips',
        description: 'Daily wellness and safety reminders',
        content: {
            tips: [
                'Remember to take regular breaks from your screen',
                'Stay hydrated - aim for 8 glasses of water daily',
                'Use proper ergonomics at your workstation',
                'Take the stairs for extra exercise',
                'Practice good hand hygiene',
            ],
            wellness_metric: 'Steps Goal: 10,000 daily',
        },
        duration: 12000, // 12 seconds
    },
    {
        category: 'social',
        title: 'Team Celebrations',
        description: 'Celebrating our people and achievements',
        content: {
            celebrations: [
                'Happy Birthday Sarah Chen! 🎉',
                'Congratulations to the Sales team on Q4 results! 🏆',
                'Welcome new team members joining this month! 👋',
                'Tech Talk Friday: AI in the Workplace - 3PM Conference Room A',
            ],
            upcoming_events: [
                'Monthly Town Hall - Next Tuesday 10AM',
                'Volunteer Day - Community Garden - Saturday',
                'Holiday Party Planning - Committee Meeting Thursday',
            ],
        },
        duration: 18000, // 18 seconds
    },
    {
        category: 'weather',
        title: 'Weather & Transport',
        description: 'Current weather and transport updates',
        content: {
            weather: {
                current: '22°C Partly Cloudy',
                forecast: 'High 25°C, Low 18°C',
                uv_index: '6 - High',
                rain_chance: '20%',
            },
            transport: [
                'Train services operating normally',
                'Light delays on Bus Route 123',
                'Bike sharing stations: 85% available',
            ],
        },
        duration: 25000, // 25 seconds
    },
];

// Generate Mock Displays
function generateMockDisplays() {
    const displays = [];
    let displayId = 1;

    MOCK_BUILDINGS.forEach((building) => {
        const levels = MOCK_LEVELS.filter(
            (level) => level.parent_id === building.id,
        );

        levels.forEach((level) => {
            // Generate 2-4 displays per level
            const displayCount = predictableRandomInt(4, 2);

            for (let i = 0; i < displayCount; i++) {
                const orientation =
                    DISPLAY_ORIENTATIONS[
                        predictableRandomInt(DISPLAY_ORIENTATIONS.length)
                    ];
                const resolution =
                    DISPLAY_RESOLUTIONS.filter(
                        (res) =>
                            (orientation === 'portrait' &&
                                res.includes('x1920')) ||
                            (orientation === 'landscape' &&
                                res.includes('1920x')) ||
                            orientation === 'square',
                    )[0] || '1920x1080';

                const display = {
                    id: `display-${String(displayId).padStart(3, '0')}`,
                    name: `${level.name} Display ${String.fromCharCode(65 + i)}`,
                    description: `Digital signage display located in ${level.name} of ${building.name}`,

                    // Location
                    building_id: building.id,
                    level_id: level.id,
                    zone_id: building.parent_id,
                    location: {
                        building: building.name,
                        level: level.name,
                        area: [
                            'Main Corridor',
                            'Reception Area',
                            'Break Room',
                            'Elevator Lobby',
                            'Meeting Room Entrance',
                        ][predictableRandomInt(5)],
                        coordinates: {
                            x: predictableRandomInt(100, 10),
                            y: predictableRandomInt(100, 10),
                        },
                    },

                    // Hardware specifications
                    hardware: {
                        model: [
                            'Samsung QM55R',
                            'LG 55SM5KE',
                            'NEC MultiSync V554',
                            'Sharp PN-M501',
                        ][predictableRandomInt(4)],
                        size_inches: [43, 50, 55, 65, 75][
                            predictableRandomInt(5)
                        ],
                        resolution,
                        orientation,
                        brightness: predictableRandomInt(500, 300), // nits
                        contrast_ratio: '5000:1',
                        viewing_angle: '178°',
                        operating_hours: predictableRandomInt(50000, 30000),
                    },

                    // Network and connectivity
                    network: {
                        ip_address: `192.168.${predictableRandomInt(255, 1)}.${predictableRandomInt(255, 1)}`,
                        mac_address: `00:1B:44:${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}:${Math.random().toString(16).substr(2, 2).toUpperCase()}`,
                        connection_type: 'Ethernet',
                        bandwidth: '100 Mbps',
                        wifi_enabled: predictableRandomInt(2) === 1,
                    },

                    // Status and health
                    status: ['online', 'offline', 'maintenance', 'error'][
                        predictableRandomInt(10) === 0
                            ? predictableRandomInt(4)
                            : 0
                    ], // 90% online
                    health: {
                        cpu_usage: predictableRandomInt(30, 5),
                        memory_usage: predictableRandomInt(60, 20),
                        storage_used: predictableRandomInt(80, 30),
                        temperature: predictableRandomInt(45, 25),
                        uptime_hours: predictableRandomInt(720, 1), // Up to 30 days
                        last_reboot: getUnixTime(
                            subDays(Date.now(), predictableRandomInt(30, 1)),
                        ),
                    },

                    // Display settings
                    settings: {
                        brightness: predictableRandomInt(100, 60),
                        volume:
                            orientation === 'portrait'
                                ? 0
                                : predictableRandomInt(50, 10),
                        power_schedule: {
                            on_time: '06:00',
                            off_time: '22:00',
                            weekend_mode: 'reduced_hours', // 08:00-18:00
                        },
                        sleep_mode: predictableRandomInt(2) === 1,
                        auto_rotation: false,
                        screensaver: {
                            enabled: true,
                            timeout_minutes: 30,
                            type: 'clock_and_weather',
                        },
                    },

                    // Content preferences
                    content_settings: {
                        allowed_categories: CONTENT_CATEGORIES.slice(
                            0,
                            predictableRandomInt(CONTENT_CATEGORIES.length, 3),
                        ).map((c) => c.id),
                        prohibited_content: ['external_feeds', 'social_media'],
                        emergency_override: true,
                        local_content_cache: true,
                        max_file_size_mb: 50,
                        supported_formats: ['jpg', 'png', 'mp4', 'html', 'pdf'],
                    },

                    // Maintenance and monitoring
                    maintenance: {
                        last_service: getUnixTime(
                            subDays(Date.now(), predictableRandomInt(90, 7)),
                        ),
                        next_service: getUnixTime(
                            addDays(Date.now(), predictableRandomInt(180, 30)),
                        ),
                        service_provider: 'TechCorp Solutions',
                        warranty_expiry: getUnixTime(
                            addDays(Date.now(), predictableRandomInt(365, 180)),
                        ),
                        cleaning_schedule: 'weekly',
                        firmware_version: `v${predictableRandomInt(5, 1)}.${predictableRandomInt(9, 0)}.${predictableRandomInt(99, 10)}`,
                        last_update: getUnixTime(
                            subDays(Date.now(), predictableRandomInt(60, 7)),
                        ),
                    },

                    // Analytics and usage
                    analytics: {
                        daily_views: predictableRandomInt(500, 50),
                        interaction_count:
                            orientation !== 'portrait'
                                ? predictableRandomInt(50, 5)
                                : 0,
                        content_engagement: `${predictableRandomInt(85, 45)}%`,
                        error_count_24h: predictableRandomInt(3, 0),
                        avg_content_display_time: predictableRandomInt(20, 8),
                    },

                    // Timestamps
                    created_at: getUnixTime(
                        subDays(Date.now(), predictableRandomInt(365, 30)),
                    ),
                    updated_at: getUnixTime(
                        subDays(Date.now(), predictableRandomInt(7, 0)),
                    ),
                    last_seen: getUnixTime(
                        subDays(Date.now(), predictableRandomInt(1, 0)),
                    ),
                };

                displays.push(display);
                displayId++;
            }
        });
    });

    return displays;
}

// Generate Mock Media Content
function generateMockMedia() {
    const media = [];
    let mediaId = 1;

    CONTENT_TEMPLATES.forEach((template) => {
        // Create 2-3 variations of each template
        const variations = predictableRandomInt(3, 2);

        for (let v = 0; v < variations; v++) {
            const mediaItem = {
                id: `media-${String(mediaId).padStart(3, '0')}`,
                name: `${template.title} ${v > 0 ? `v${v + 1}` : ''}`,
                description: template.description,
                category: template.category,
                type: MEDIA_TYPES[predictableRandomInt(MEDIA_TYPES.length)],

                // File details
                file: {
                    filename: `${template.title.toLowerCase().replace(/\s+/g, '_')}_${mediaId}.${template.category === 'weather' ? 'html' : 'jpg'}`,
                    size_bytes: predictableRandomInt(5000000, 100000), // 100KB - 5MB
                    mime_type:
                        template.category === 'weather'
                            ? 'text/html'
                            : 'image/jpeg',
                    url: `https://signage-assets.place.tech/media/${mediaId}`,
                    thumbnail_url: `https://signage-assets.place.tech/thumbs/${mediaId}_thumb.jpg`,
                    duration_seconds: template.duration / 1000 || null,
                },

                // Content metadata
                content: template.content,
                tags: [template.category, 'corporate', 'approved'],

                // Display properties
                display_properties: {
                    duration_ms: template.duration,
                    transition: ['fade', 'slide_left', 'slide_right', 'zoom'][
                        predictableRandomInt(4)
                    ],
                    background_color: '#ffffff',
                    text_color: '#333333',
                    font_family: 'Inter, sans-serif',
                    font_size: 'responsive',
                    aspect_ratio: '16:9',
                },

                // Scheduling and targeting
                scheduling: {
                    start_date: getUnixTime(
                        subDays(Date.now(), predictableRandomInt(30, 0)),
                    ),
                    end_date: getUnixTime(
                        addDays(Date.now(), predictableRandomInt(90, 30)),
                    ),
                    time_slots: [
                        { start: '06:00', end: '10:00', days: [1, 2, 3, 4, 5] },
                        { start: '12:00', end: '14:00', days: [1, 2, 3, 4, 5] },
                        { start: '16:00', end: '19:00', days: [1, 2, 3, 4, 5] },
                    ],
                    priority:
                        template.category === 'emergency'
                            ? 10
                            : predictableRandomInt(5, 1),
                    frequency: predictableRandomInt(3, 1), // times per hour
                },

                // Approval and compliance
                approval: {
                    status: ['approved', 'pending', 'rejected'][
                        template.category === 'emergency'
                            ? 0
                            : predictableRandomInt(3)
                    ],
                    approved_by: 'facilities.manager@place.tech',
                    approved_date: getUnixTime(
                        subDays(Date.now(), predictableRandomInt(14, 1)),
                    ),
                    compliance_checked: true,
                    brand_guidelines: template.category !== 'emergency',
                },

                // Analytics
                performance: {
                    impressions: predictableRandomInt(5000, 500),
                    unique_views: predictableRandomInt(2000, 200),
                    engagement_rate: `${predictableRandomInt(75, 25)}%`,
                    average_view_time: predictableRandomInt(
                        template.duration / 1000,
                        3,
                    ),
                    skip_rate: `${predictableRandomInt(15, 2)}%`,
                },

                // Metadata
                created_by: 'marketing.team@place.tech',
                created_at: getUnixTime(
                    subDays(Date.now(), predictableRandomInt(60, 7)),
                ),
                updated_at: getUnixTime(
                    subDays(Date.now(), predictableRandomInt(7, 0)),
                ),
                version: `v1.${v}`,
                status: 'active',
            };

            media.push(mediaItem);
            mediaId++;
        }
    });

    return media;
}

// Generate Mock Playlists
function generateMockPlaylists(displays, media) {
    const playlists = [];
    let playlistId = 1;

    // Create building-wide playlists
    MOCK_BUILDINGS.forEach((building) => {
        const buildingDisplays = displays.filter(
            (d) => d.building_id === building.id,
        );

        // General playlist for all displays in building
        const generalPlaylist = {
            id: `playlist-${String(playlistId).padStart(3, '0')}`,
            name: `${building.name} General Content`,
            description: `Default content rotation for all displays in ${building.name}`,

            // Content items (randomly select 5-8 media items)
            items: media
                .filter((m) =>
                    ['announcements', 'corporate', 'wellness'].includes(
                        m.category,
                    ),
                )
                .sort(() => 0.5 - Math.random())
                .slice(0, predictableRandomInt(8, 5))
                .map((mediaItem, index) => ({
                    id: `item-${playlistId}-${index + 1}`,
                    media_id: mediaItem.id,
                    order: index + 1,
                    duration_override: null,
                    start_date: mediaItem.scheduling.start_date,
                    end_date: mediaItem.scheduling.end_date,
                    conditions: {
                        weather: null,
                        occupancy: null,
                        time_based: true,
                    },
                })),

            // Playlist settings
            settings: {
                loop: true,
                shuffle: false,
                auto_advance: true,
                emergency_interruption: true,
                volume_control: true,
                transition_effect: 'fade',
                default_duration: 15000,
            },

            // Targeting
            target: {
                displays: buildingDisplays.map((d) => d.id),
                zones: [building.id],
                categories: ['lobby', 'corridor', 'general'],
            },

            // Scheduling
            schedule: {
                active_hours: {
                    start: '06:00',
                    end: '22:00',
                    timezone: 'Australia/Sydney',
                },
                days: [1, 2, 3, 4, 5], // Weekdays
                override_holidays: false,
            },

            // Metadata
            created_by: 'facilities.manager@place.tech',
            created_at: getUnixTime(
                subDays(Date.now(), predictableRandomInt(30, 7)),
            ),
            updated_at: getUnixTime(
                subDays(Date.now(), predictableRandomInt(7, 0)),
            ),
            status: 'active',
            priority: 5,
        };

        playlists.push(generalPlaylist);
        playlistId++;

        // Meeting room playlist (if building has meeting rooms)
        if (predictableRandomInt(2) === 0) {
            const meetingPlaylist = {
                id: `playlist-${String(playlistId).padStart(3, '0')}`,
                name: `${building.name} Meeting Rooms`,
                description: `Content specifically for meeting room displays in ${building.name}`,

                items: media
                    .filter((m) =>
                        ['events', 'wayfinding', 'announcements'].includes(
                            m.category,
                        ),
                    )
                    .sort(() => 0.5 - Math.random())
                    .slice(0, 4)
                    .map((mediaItem, index) => ({
                        id: `item-${playlistId}-${index + 1}`,
                        media_id: mediaItem.id,
                        order: index + 1,
                        duration_override: null,
                        start_date: mediaItem.scheduling.start_date,
                        end_date: mediaItem.scheduling.end_date,
                    })),

                target: {
                    displays: buildingDisplays
                        .filter((d) => d.location.area.includes('Meeting'))
                        .map((d) => d.id),
                    zones: [building.id],
                    categories: ['meeting_room'],
                },

                settings: {
                    loop: true,
                    auto_advance: true,
                    emergency_interruption: true,
                    show_room_schedule: true,
                    integration: 'calendar_api',
                },

                created_by: 'it.admin@place.tech',
                created_at: getUnixTime(
                    subDays(Date.now(), predictableRandomInt(21, 3)),
                ),
                updated_at: getUnixTime(
                    subDays(Date.now(), predictableRandomInt(5, 0)),
                ),
                status: 'active',
                priority: 7,
            };

            playlists.push(meetingPlaylist);
            playlistId++;
        }
    });

    // Emergency playlist (organization-wide)
    const emergencyPlaylist = {
        id: `playlist-emergency`,
        name: 'Emergency Broadcast',
        description: 'High-priority emergency communications for all displays',

        items: media
            .filter((m) => m.category === 'emergency')
            .map((mediaItem, index) => ({
                id: `emergency-item-${index + 1}`,
                media_id: mediaItem.id,
                order: index + 1,
                duration_override: null,
            })),

        target: {
            displays: displays.map((d) => d.id), // All displays
            zones: ['zone-EmWFTjuYExK'],
            categories: ['emergency'],
        },

        settings: {
            loop: true,
            interrupt_all: true,
            max_volume: true,
            ignore_schedule: true,
            manual_dismiss_only: true,
        },

        created_by: 'security.manager@place.tech',
        created_at: getUnixTime(subDays(Date.now(), 100)),
        updated_at: getUnixTime(subDays(Date.now(), 50)),
        status: 'standby', // Activated only during emergencies
        priority: 10,
    };

    playlists.push(emergencyPlaylist);

    // Distribution playlist whose items play once at times relative to now,
    // so the next play order is known whenever the mock loads
    const hour = 60 * 60;
    const now = getUnixTime(Date.now());
    const distribution_schedules = [
        [{ play_at: now + 3 * hour, play_period: 60 }],
        [],
        [{ play_at: now + hour, play_period: 30 }],
        [{ play_at: now - 10 * 60, play_period: 60 }],
        [{ play_at: now - 48 * hour, play_period: 60 }],
    ];
    playlists.push({
        id: 'playlist-distribution',
        name: 'Lobby Distribution',
        description: 'Media scheduled to play at set times in the lobby',
        distribution: true,
        items: distribution_schedules.map((schedules, index) => ({
            id: `distribution-item-${index + 1}`,
            media_id: media[index].id,
            order: index + 1,
            schedules,
        })),
        settings: { loop: true, shuffle: false, default_duration: 15000 },
        target: { displays: [], zones: [], categories: [] },
        created_by: 'facilities.manager@place.tech',
        created_at: getUnixTime(subDays(Date.now(), 10)),
        updated_at: getUnixTime(subDays(Date.now(), 1)),
        status: 'active',
    });

    return playlists;
}

// Create all mock data
const MOCK_DISPLAYS = generateMockDisplays();
/**
 * Media and playlists keep the generated fields that displays read. Changes
 * from the API go in each item's `engine` field, which `toEngineMedia` and
 * `toEnginePlaylist` apply last.
 */
const MOCK_MEDIA = generateMockMedia();
const MOCK_PLAYLISTS = generateMockPlaylists(MOCK_DISPLAYS, MOCK_MEDIA);
const MOCK_TEMPLATES: HashMap[] = [];
const MOCK_TEMPLATE_MAPPINGS: HashMap[] = [];
const MOCK_PLUGINS = [
    {
        id: 'weather',
        name: 'Weather',
        description: 'Current weather signage widget',
        uri: '/plugins/weather/index.html',
        enabled: true,
        defaults: { units: 'metric' },
        params: {
            location: {
                type: 'string',
                title: 'Location',
                default: 'Sydney',
            },
        },
    },
    {
        id: 'clock',
        name: 'Clock',
        description: 'Clock signage widget',
        uri: '/plugins/clock/index.html',
        enabled: true,
        defaults: { format: '24h' },
        params: {},
    },
];

const FACILITIES_GROUP_ID = 'signage-group-facilities';
const MARKETING_GROUP_ID = 'signage-group-marketing';
const SIGNAGE_GROUPS: Array<{ group: any; permissions: number }> = [
    {
        group: {
            id: FACILITIES_GROUP_ID,
            name: 'Facilities Signage',
            description: 'Facility-managed signage content',
            subsystems: ['signage'],
        },
        permissions: 0xff,
    },
    {
        group: {
            id: MARKETING_GROUP_ID,
            name: 'Marketing Signage',
            description: 'Marketing managed signage content',
            subsystems: ['signage'],
        },
        permissions: 0x81,
    },
];

const SIGNAGE_GROUP_USERS: any[] = [
    {
        group_id: 'signage-group-facilities',
        user_id: MOCK_STAFF[0].email,
        permissions: 0xff,
        user: MOCK_STAFF[0],
    },
    {
        group_id: 'signage-group-facilities',
        user_id: MOCK_STAFF[1].email,
        permissions: 0x41,
        user: MOCK_STAFF[1],
    },
];

/** Organisation directory groups returned by the staff API */
const MOCK_DIRECTORY_GROUPS = [
    {
        id: '6a1c9a4e-0000-4000-8000-000000000001',
        name: 'All Staff',
        email: 'all-staff@place.tech',
    },
    {
        id: '6a1c9a4e-0000-4000-8000-000000000002',
        name: 'Facilities Team',
        email: 'facilities@place.tech',
    },
    {
        id: '6a1c9a4e-0000-4000-8000-000000000003',
        name: 'Marketing Team',
        email: 'marketing@place.tech',
    },
    {
        id: '6a1c9a4e-0000-4000-8000-000000000004',
        name: 'Reception',
        email: 'reception@place.tech',
    },
];

const SIGNAGE_GROUP_ZONES: any[] = [
    {
        group_id: 'signage-group-facilities',
        zone_id: MOCK_BUILDINGS[0].id,
        permissions: 0xff,
        deny: false,
        zone: MOCK_BUILDINGS[0],
    },
];

function listSignageMockGroups(query_params: Record<string, string> = {}) {
    return SIGNAGE_GROUPS.map((item) => item.group).filter((group) => {
        if (
            query_params.subsystem &&
            !group.subsystems?.includes(query_params.subsystem)
        ) {
            return false;
        }
        if (
            query_params.parent_id &&
            group.parent_id !== query_params.parent_id
        ) {
            return false;
        }
        if (query_params.q) {
            const search = query_params.q.toLowerCase();
            return (
                group.name.toLowerCase().includes(search) ||
                group.description.toLowerCase().includes(search)
            );
        }
        return true;
    });
}

function filterByGroup<T>(items: T[], group_id = '') {
    if (!group_id || group_id === SIGNAGE_GROUPS[0].group.id) return items;
    return items.filter((_, index) => index % 2 === 0);
}

/** Group links of media and playlists. Older mock records use the seeded links. */
function contentGroupIds(item: HashMap, index: number): string[] {
    return (
        item.group_ids ??
        (index % 2 === 0
            ? [FACILITIES_GROUP_ID, MARKETING_GROUP_ID]
            : [FACILITIES_GROUP_ID])
    );
}

function contentGroupScope(query_params: HashMap = {}) {
    const { group_id, include_child_data } = query_params;
    if (!group_id) return null;
    const groups = new Set<string>([group_id]);
    if (`${include_child_data}` === 'true') {
        // The set also visits newly added descendants and skips repeated IDs.
        for (const parent_id of groups) {
            for (const { group } of SIGNAGE_GROUPS) {
                if (group.parent_id === parent_id) groups.add(group.id);
            }
        }
    }
    return groups;
}

function filterContentByGroup<T extends HashMap>(
    items: T[],
    query_params: HashMap = {},
) {
    const groups = contentGroupScope(query_params);
    if (!groups) return items;
    return items.filter((item, index) =>
        contentGroupIds(item, index).some((id) => groups.has(id)),
    );
}

/**
 * Groups holding an item, matching the index parity `filterByGroup` uses to
 * fake group scoping.
 */
function sharedWithGroups(items: any[], id: string) {
    const index = items.findIndex((item) => item.id === id);
    if (index < 0) return [];
    const group_ids: string[] | undefined = items[index].group_ids;
    const groups = group_ids
        ? SIGNAGE_GROUPS.filter(({ group }) => group_ids.includes(group.id))
        : index % 2 === 0
          ? SIGNAGE_GROUPS
          : [SIGNAGE_GROUPS[0]];
    return groups.map(({ group }) => ({ id: group.id, name: group.name }));
}

function toEngineMedia(item: any) {
    const is_video = item.type === 'video';
    return {
        id: item.id,
        name: item.name,
        description: item.description,
        media_type: is_video ? 'video' : 'image',
        media_uri: item.file?.url,
        media_id: '',
        thumbnail_id: item.file?.thumbnail_url ? item.id + '-thumb' : '',
        orientation: 'landscape',
        play_time: item.display_properties?.duration_ms || 15000,
        video_length: is_video ? item.display_properties?.duration_ms : 0,
        created_at: item.created_at,
        updated_at: item.updated_at,
        valid_from: item.scheduling?.start_date,
        valid_until: item.scheduling?.end_date,
        tags: item.tags || [],
        ...item.engine,
    };
}

function toEnginePlaylist(item: any) {
    return {
        id: item.id,
        name: item.name,
        description: item.description,
        enabled: item.status !== 'disabled',
        distribution: !!item.distribution,
        random: !!item.settings?.shuffle,
        default_duration: item.settings?.default_duration || 15000,
        default_animation: 1,
        orientation: 'landscape',
        play_count: 0,
        created_at: item.created_at,
        updated_at: item.updated_at,
        ...item.engine,
    };
}

/** Find the item with the given ID, or throw a 404 */
function findItem<T extends { id?: string }>(
    list: T[],
    id: string,
    label: string,
) {
    const item = list.find((entry) => entry.id === id);
    if (!item) throw { status: 404, message: `${label} not found` };
    return item;
}

/** Remove the item with the given ID from `list`, if it is there */
function removeItem(list: { id?: string }[], id: string) {
    const index = list.findIndex((entry) => entry.id === id);
    if (index >= 0) list.splice(index, 1);
}

/** Merge API changes into the `engine` field of a media item or playlist */
function applyEngineChanges(item: HashMap, changes: HashMap) {
    item.engine = { ...item.engine, ...changes };
    if (changes.tags) item.tags = changes.tags;
    item.updated_at = getUnixTime(Date.now());
}

/** Response for a share request: every item is linked */
function shareResult(query_params: HashMap) {
    const items = `${query_params?.items || ''}`.split(',').filter(Boolean);
    return { linked: items, already_present: [] };
}

/** Users that can approve content for a group */
function approvers(group_id: string) {
    return SIGNAGE_GROUP_USERS.filter((item) => item.group_id === group_id).map(
        (item) => ({
            id: item.user?.email || item.user_id,
            name: item.user?.name || item.user_id,
        }),
    );
}

function playlistMediaResponse(playlist_id: string, approved = false) {
    const playlist = MOCK_PLAYLISTS.find((item) => item.id === playlist_id);
    // Distribution playlist items reference their schedule ids
    const distribution = !!playlist?.distribution;
    const media_ids = [
        ...new Set((playlist?.items || []).map((item) => item.media_id)),
    ];
    return {
        id: `${playlist_id}-media`,
        playlist_id,
        media: media_ids
            .map((id) => MOCK_MEDIA.find((item) => item.id === id))
            .filter((item) => !!item)
            .map(toEngineMedia),
        items: (playlist?.items || []).map((item) =>
            distribution ? item.id : item.media_id,
        ),
        schedules: (playlist?.items || []).map((item) => ({
            id: item.id,
            item_id: item.media_id,
            schedules: item.schedules || [],
            ...(distribution
                ? {
                      media: toEngineMedia(
                          MOCK_MEDIA.find(({ id }) => id === item.media_id),
                      ),
                  }
                : {}),
        })),
        approved,
        approval_requested: false,
        updated_at: playlist?.updated_at || getUnixTime(Date.now()),
    };
}

function signageDisplay(display_id: string) {
    if (display_id === 'display-1') {
        throw { status: 404, message: 'Display not found' };
    }
    const display =
        MOCK_DISPLAYS.find((item) => item.id === display_id) ||
        MOCK_DISPLAYS[0];
    const playlists = MOCK_PLAYLISTS.filter(
        (playlist) =>
            playlist.target?.displays?.includes(display.id) ||
            playlist.target?.zones?.includes(display.zone_id),
    ).slice(0, 3);
    const mapped_playlists = playlists.length
        ? playlists
        : MOCK_PLAYLISTS.slice(0, 2);
    const media_ids = [
        ...new Set(
            mapped_playlists.flatMap((playlist) =>
                playlist.items.map((item) => item.media_id),
            ),
        ),
    ];
    return {
        id: display_id,
        zones: [display.zone_id, display.building_id].filter(Boolean),
        playlist_mappings: {
            [display_id]: mapped_playlists.map((playlist) => playlist.id),
            [display.zone_id]: [],
        },
        playlist_config: Object.fromEntries(
            mapped_playlists.map((playlist) => [
                playlist.id,
                [
                    toEnginePlaylist(playlist),
                    playlist.items.map((item) => item.media_id),
                ],
            ]),
        ),
        playlist_media: media_ids
            .map((id) => MOCK_MEDIA.find((item) => item.id === id))
            .filter((item) => !!item)
            .map(toEngineMedia),
        plugins: MOCK_PLUGINS,
    };
}

/** Zone of the mock video wall: two rows of three displays */
export const MOCK_VIDEO_WALL_ID = 'zone-video-wall-foyer';

/**
 * Add a video wall zone, with the first spaces as displays of the wall.
 * Spaces restored from the session keep their own wall settings.
 */
function addMockVideoWall() {
    if (!MOCK_ZONES.some((zone) => zone.id === MOCK_VIDEO_WALL_ID)) {
        MOCK_ZONES.push({
            id: MOCK_VIDEO_WALL_ID,
            tags: ['signage'],
            name: 'Foyer Video Wall',
            display_name: 'Foyer Video Wall',
            description: 'Six displays in the main foyer',
            parent_id: MOCK_BUILDINGS[0]?.id || '',
            sign_layout: '111\n111',
        });
    }
    MOCK_SPACES.slice(0, 3).forEach((space, index) => {
        const display = space as typeof space & {
            sign_sync_zone_id?: string | null;
            sign_sync_index?: number;
        };
        if (display.sign_sync_zone_id !== undefined) return;
        display.sign_sync_zone_id = MOCK_VIDEO_WALL_ID;
        display.sign_sync_index = index;
    });
}

// Add signage zones to the global zones array
export function registerMockSignage() {
    // MOCK_ZONES is already imported at the top of the file

    // Add signage zone entries for displays
    persist('signage-media', MOCK_MEDIA);
    persist('signage-playlists', MOCK_PLAYLISTS);
    persist('signage-groups', SIGNAGE_GROUPS);
    persist('signage-group-users', SIGNAGE_GROUP_USERS);
    persist('signage-group-zones', SIGNAGE_GROUP_ZONES);
    persist('signage-templates', MOCK_TEMPLATES);
    persist('signage-template-mappings', MOCK_TEMPLATE_MAPPINGS);

    MOCK_DISPLAYS.forEach((display, index) => {
        // Zones restored from the session can hold the display already
        if (index < 10 && !MOCK_ZONES.some((zone) => zone.id === display.id)) {
            // Only add first 10 to avoid clutter
            MOCK_ZONES.push({
                id: display.id,
                tags: ['signage', 'display'],
                display_name: display.name.split(' ').slice(-2).join(' '), // Extract "Display A" from "Level 1 Display A"
                name: display.name,
                parent_id: display.building_id,
                description: display.description,
                hardware: display.hardware,
                status: display.status,
                // A zone location is text
                location: [
                    display.location.building,
                    display.location.level,
                    display.location.area,
                ].join(', '),
            });
        }
    });

    addMockVideoWall();

    // Register API endpoints

    registerMockEndpoint({
        path: '/api/engine/v2/groups/current',
        method: 'GET',
        callback: (request) => {
            if (request.query_params?.subsystem === 'signage') {
                return SIGNAGE_GROUPS;
            }
            return [];
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/groups',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) => listSignageMockGroups(request.query_params),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/groups',
        method: 'POST',
        callback: (request) => {
            const group = {
                ...request.body,
                id: mockId('signage-group-'),
                subsystems: request.body?.subsystems || ['signage'],
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            };
            SIGNAGE_GROUPS.push({ group, permissions: 0xff });
            return group;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/groups/:id',
        method: 'PATCH',
        callback: (request) => {
            const item = SIGNAGE_GROUPS.find(
                ({ group }) => group.id === request.route_params.id,
            );
            if (!item) throw { status: 404, message: 'Group not found' };
            item.group = {
                ...item.group,
                ...request.body,
                updated_at: new Date().toISOString(),
            };
            return item.group;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/groups/:id',
        method: 'GET',
        callback: (request) => {
            const item = SIGNAGE_GROUPS.find(
                ({ group }) => group.id === request.route_params.id,
            );
            if (!item) throw { status: 404, message: 'Group not found' };
            return item.group;
        },
    });

    // Effective features: each group's own flags merged over its ancestors'
    registerMockEndpoint({
        path: '/api/engine/v2/groups/:id/features',
        method: 'GET',
        callback: (request) => {
            const groups = SIGNAGE_GROUPS.map(({ group }) => group);
            const chain: any[] = [];
            let group = groups.find(({ id }) => id === request.route_params.id);
            while (group && !chain.includes(group)) {
                chain.unshift(group);
                group = groups.find(({ id }) => id === group.parent_id);
            }
            if (!chain.length) throw { status: 404, message: 'Not found' };
            const features: Record<string, Record<string, unknown>> = {};
            for (const { features: own = {} } of chain) {
                for (const [subsystem, flags] of Object.entries(own)) {
                    features[subsystem] = {
                        ...features[subsystem],
                        ...(flags as Record<string, unknown>),
                    };
                }
            }
            const subsystem = request.query_params?.subsystem;
            return subsystem
                ? { [subsystem]: features[subsystem] || {} }
                : features;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/groups/:id',
        method: 'DELETE',
        callback: (request) => {
            const index = SIGNAGE_GROUPS.findIndex(
                ({ group }) => group.id === request.route_params.id,
            );
            if (index >= 0) SIGNAGE_GROUPS.splice(index, 1);
            return {};
        },
    });

    registerMockEndpoint({
        path: '/api/staff/v1/groups',
        method: 'GET',
        callback: (request) => {
            const q = (request.query_params?.q || '').toLowerCase();
            return MOCK_DIRECTORY_GROUPS.filter(
                (group) =>
                    !q ||
                    group.name.toLowerCase().includes(q) ||
                    group.email.toLowerCase().includes(q),
            );
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_users',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) =>
            SIGNAGE_GROUP_USERS.filter(
                (item) => item.group_id === request.query_params?.group_id,
            ),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_users',
        method: 'POST',
        callback: (request) => {
            const user = MOCK_STAFF.find(
                (item) =>
                    item.email === request.body.user_id ||
                    item.id === request.body.user_id,
            );
            const group = SIGNAGE_GROUPS.find(
                (item) => item.group.id === request.body.group_id,
            )?.group;
            // Like the backend, omitted permissions use the group defaults
            const item = {
                ...request.body,
                user_id: request.body.user_id,
                permissions:
                    request.body.permissions ?? group?.default_permissions ?? 0,
                user,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            };
            SIGNAGE_GROUP_USERS.push(item);
            return item;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_users/:user_id/:group_id',
        method: 'PATCH',
        callback: (request) => {
            const user_id = decodeURIComponent(request.route_params.user_id);
            const group_id = decodeURIComponent(request.route_params.group_id);
            const item = SIGNAGE_GROUP_USERS.find(
                (row) => row.user_id === user_id && row.group_id === group_id,
            );
            if (!item) throw { status: 404, message: 'Group user not found' };
            Object.assign(item, request.body, {
                updated_at: new Date().toISOString(),
            });
            return item;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_users/:user_id/:group_id',
        method: 'DELETE',
        callback: (request) => {
            const user_id = decodeURIComponent(request.route_params.user_id);
            const group_id = decodeURIComponent(request.route_params.group_id);
            const index = SIGNAGE_GROUP_USERS.findIndex(
                (row) => row.user_id === user_id && row.group_id === group_id,
            );
            if (index >= 0) SIGNAGE_GROUP_USERS.splice(index, 1);
            return {};
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_zones',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) =>
            SIGNAGE_GROUP_ZONES.filter(
                (item) => item.group_id === request.query_params?.group_id,
            ),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_zones',
        method: 'POST',
        callback: (request) => {
            const zone = MOCK_ZONES.find(
                (item) => item.id === request.body.zone_id,
            );
            const item = {
                ...request.body,
                permissions: request.body.permissions || 0,
                deny: !!request.body.deny,
                zone,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
            };
            SIGNAGE_GROUP_ZONES.push(item);
            return item;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_zones/:group_id/:zone_id',
        method: 'PATCH',
        callback: (request) => {
            const group_id = decodeURIComponent(request.route_params.group_id);
            const zone_id = decodeURIComponent(request.route_params.zone_id);
            const item = SIGNAGE_GROUP_ZONES.find(
                (row) => row.group_id === group_id && row.zone_id === zone_id,
            );
            if (!item) throw { status: 404, message: 'Group zone not found' };
            Object.assign(item, request.body, {
                updated_at: new Date().toISOString(),
            });
            return item;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/group_zones/:group_id/:zone_id',
        method: 'DELETE',
        callback: (request) => {
            const group_id = decodeURIComponent(request.route_params.group_id);
            const zone_id = decodeURIComponent(request.route_params.zone_id);
            const index = SIGNAGE_GROUP_ZONES.findIndex(
                (row) => row.group_id === group_id && row.zone_id === zone_id,
            );
            if (index >= 0) SIGNAGE_GROUP_ZONES.splice(index, 1);
            return {};
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) => {
            const tags = String(request.query_params.tags || '')
                .split(',')
                .filter((tag) => !!tag);
            return filterContentByGroup(MOCK_MEDIA, request.query_params)
                .filter(
                    (item) =>
                        !tags.length ||
                        (item.tags || []).some((tag) => tags.includes(tag)),
                )
                .map(toEngineMedia);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/tags',
        method: 'GET',
        callback: (request) => [
            ...new Set(
                filterContentByGroup(MOCK_MEDIA, request.query_params)
                    .flatMap((item) => item.tags || [])
                    .filter((tag) => !!tag),
            ),
        ],
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/tag_counts',
        method: 'GET',
        callback: (request) => {
            const counts: Record<string, number> = {};
            for (const item of filterContentByGroup(
                MOCK_MEDIA,
                request.query_params,
            )) {
                for (const tag of item.tags || []) {
                    if (!tag) continue;
                    counts[tag] = (counts[tag] || 0) + 1;
                }
            }
            return counts;
        },
    });

    /** Media in the request's scope that has `tag` */
    const taggedMedia = (query_params: HashMap, tag: string) =>
        filterContentByGroup(MOCK_MEDIA, query_params).filter((item) =>
            toEngineMedia(item).tags.includes(tag),
        );

    // Before `/signage/media/:id`, which would match `tags` as an ID
    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/tags',
        method: 'PATCH',
        callback: ({ query_params }) => {
            const { current_tag, new_tag } = query_params;
            for (const item of taggedMedia(query_params, current_tag)) {
                const tags = toEngineMedia(item).tags.map((tag: string) =>
                    tag === current_tag ? new_tag : tag,
                );
                applyEngineChanges(item, { tags: [...new Set(tags)] });
            }
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/tags',
        method: 'DELETE',
        callback: ({ query_params }) => {
            const { tag } = query_params;
            const items = taggedMedia(query_params, tag);
            if (`${query_params.remove_media}` === 'true') {
                const scope = contentGroupScope(query_params);
                const changes = items.map((item) => ({
                    item,
                    remaining_groups: scope
                        ? contentGroupIds(
                              item,
                              MOCK_MEDIA.indexOf(item),
                          ).filter((id) => !scope.has(id))
                        : [],
                }));
                for (const { item, remaining_groups } of changes) {
                    if (remaining_groups.length) {
                        item.group_ids = remaining_groups;
                    } else {
                        removeItem(MOCK_MEDIA, item.id);
                    }
                }
                return;
            }
            for (const item of items) {
                applyEngineChanges(item, {
                    tags: toEngineMedia(item).tags.filter(
                        (value: string) => value !== tag,
                    ),
                });
            }
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media',
        method: 'POST',
        callback: (request) => {
            const now = getUnixTime(Date.now());
            const item = {
                id: mockId('media-'),
                ...(request.query_params?.group_id
                    ? { group_ids: [request.query_params.group_id] }
                    : {}),
                name: request.body?.name || '',
                type: request.body?.media_type === 'video' ? 'video' : 'image',
                tags: request.body?.tags || [],
                created_at: now,
                updated_at: now,
                engine: { ...request.body },
            };
            MOCK_MEDIA.push(item);
            return toEngineMedia(item);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/:id',
        method: 'GET',
        callback: (request) => ({
            ...toEngineMedia(
                findItem(MOCK_MEDIA, request.route_params.id, 'Media'),
            ),
            shared_with: sharedWithGroups(MOCK_MEDIA, request.route_params.id),
        }),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/:id',
        method: 'PATCH',
        callback: (request) => {
            const item = findItem(MOCK_MEDIA, request.route_params.id, 'Media');
            applyEngineChanges(item, request.body || {});
            return toEngineMedia(item);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/:id',
        method: 'DELETE',
        callback: (request) => {
            const id = request.route_params.id;
            removeItem(MOCK_MEDIA, id);
            for (const playlist of MOCK_PLAYLISTS) {
                playlist.items = playlist.items.filter(
                    (item) => item.media_id !== id,
                );
            }
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/:id/thumbnail',
        method: 'GET',
        callback: () => ({}),
    });

    // Webpage and plugin thumbnails start from a server side screenshot
    registerMockEndpoint({
        path: '/api/engine/v2/uploads/screenshot',
        method: 'POST',
        callback: (request) => ({
            id: `upload-screenshot-${Date.now()}`,
            file_name: `screenshot-${new URL(request.body.url).host}.jpg`,
            file_mime: 'image/jpeg',
            tags: ['screenshot'],
        }),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/uploads/:id',
        method: 'DELETE',
        callback: () => ({}),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/media/share',
        method: 'POST',
        callback: (request) => shareResult(request.query_params),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/plugins',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: () => MOCK_PLUGINS,
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/plugins/:id',
        method: 'GET',
        callback: (request) =>
            MOCK_PLUGINS.find(
                (plugin) => plugin.id === request.route_params.id,
            ) || {},
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists',
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: (request) =>
            filterContentByGroup(MOCK_PLAYLISTS, request.query_params).map(
                toEnginePlaylist,
            ),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/approvers',
        method: 'GET',
        callback: (request) => approvers(request.query_params?.group_id),
    });

    const findPlaylist = (id: string) =>
        findItem(MOCK_PLAYLISTS, id, 'Playlist');

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists',
        method: 'POST',
        callback: (request) => {
            const now = getUnixTime(Date.now());
            const playlist = {
                id: mockId('playlist-'),
                ...(request.query_params?.group_id
                    ? { group_ids: [request.query_params.group_id] }
                    : {}),
                name: request.body?.name || '',
                description: request.body?.description || '',
                status: 'active',
                items: [],
                settings: {},
                created_at: now,
                updated_at: now,
                engine: { ...request.body },
            };
            MOCK_PLAYLISTS.push(playlist);
            return toEnginePlaylist(playlist);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id',
        method: 'GET',
        callback: (request) => ({
            ...toEnginePlaylist(findPlaylist(request.route_params.id)),
            shared_with: sharedWithGroups(
                MOCK_PLAYLISTS,
                request.route_params.id,
            ),
        }),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id',
        method: 'PATCH',
        callback: (request) => {
            const playlist = findPlaylist(request.route_params.id);
            applyEngineChanges(playlist, request.body || {});
            return toEnginePlaylist(playlist);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id',
        method: 'DELETE',
        callback: (request) =>
            removeItem(MOCK_PLAYLISTS, request.route_params.id),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media',
        method: 'GET',
        callback: (request) =>
            playlistMediaResponse(request.route_params.id, false),
    });

    // The body lists media IDs, or schedule IDs for distribution playlists.
    // Items keep their schedules when they stay in the list.
    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media',
        method: 'POST',
        callback: (request) => {
            const playlist = findPlaylist(request.route_params.id);
            const distribution = !!playlist.distribution;
            const refs: string[] = Array.isArray(request.body)
                ? request.body
                : [];
            playlist.items = refs.map(
                (ref) =>
                    playlist.items.find(
                        (item) =>
                            (distribution ? item.id : item.media_id) === ref,
                    ) || { id: mockId('item-'), media_id: ref, schedules: [] },
            );
            playlist.updated_at = getUnixTime(Date.now());
            return playlistMediaResponse(playlist.id, false);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media/schedule',
        method: 'POST',
        callback: (request) => {
            const playlist = findPlaylist(request.route_params.id);
            playlist.items.push({
                id: mockId('schedule-'),
                media_id: request.body?.item_id,
                schedules: request.body?.schedules || [],
            });
            playlist.updated_at = getUnixTime(Date.now());
            return playlistMediaResponse(playlist.id, false);
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media/schedule/:item_id',
        method: 'PATCH',
        callback: (request) => {
            const playlist = findPlaylist(request.route_params.id);
            const item = findItem<HashMap>(
                playlist.items,
                request.route_params.item_id,
                'Schedule',
            );
            if (request.body?.item_id) item.media_id = request.body.item_id;
            if (request.body?.schedules)
                item.schedules = request.body.schedules;
            playlist.updated_at = getUnixTime(Date.now());
            return {
                id: item.id,
                item_id: item.media_id,
                schedules: item.schedules || [],
            };
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media/revisions',
        method: 'GET',
        callback: (request) => [
            playlistMediaResponse(request.route_params.id, false),
            playlistMediaResponse(request.route_params.id, true),
        ],
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media/approve',
        method: 'POST',
        callback: (request) =>
            playlistMediaResponse(request.route_params.id, true),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/:id/media/request_approval',
        method: 'POST',
        callback: () => ({}),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/playlists/share',
        method: 'POST',
        callback: (request) => shareResult(request.query_params),
    });

    registerMockSignageTemplates();

    // After the other `/signage/*` routes, which it would otherwise match
    registerMockEndpoint({
        path: '/api/engine/v2/signage/:id',
        method: 'GET',
        callback: (request) => signageDisplay(request.route_params.id),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/:id/metrics',
        method: 'POST',
        callback: () => ({}),
    });

    registerMockSignageImageGen();
}

/**
 * Signage templates and the mappings that show them on displays. The mock
 * keeps no drafts, so an edit changes the live template.
 */
function registerMockSignageTemplates() {
    const BASE = '/api/engine/v2/signage/templates';
    const MAPPINGS = '/api/engine/v2/signage/template_mappings';
    const now = () => new Date().toISOString();
    const findTemplate = (id: string) =>
        findItem(MOCK_TEMPLATES, id, 'Template');

    registerMockEndpoint({
        path: BASE,
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: ({ query_params }) =>
            filterByGroup(MOCK_TEMPLATES, query_params?.group_id).filter(
                (item) =>
                    `${query_params?.approved}` !== 'true' || item.approved,
            ),
    });

    // Before `${BASE}/:id`, which would match these names as IDs
    registerMockEndpoint({
        path: `${BASE}/approvers`,
        method: 'GET',
        callback: ({ query_params }) => approvers(query_params?.group_id),
    });

    registerMockEndpoint({
        path: `${BASE}/share`,
        method: 'POST',
        callback: ({ query_params }) => shareResult(query_params),
    });

    registerMockEndpoint({
        path: `${BASE}/:id`,
        method: 'GET',
        callback: ({ route_params }) => ({
            ...findTemplate(route_params.id),
            shared_with: sharedWithGroups(MOCK_TEMPLATES, route_params.id),
        }),
    });

    registerMockEndpoint({
        path: BASE,
        method: 'POST',
        callback: ({ body }) => {
            const template = {
                tags: [],
                layouts: [],
                ...body,
                id: mockId('template-'),
                approved: false,
                approval_requested: false,
                created_at: now(),
                updated_at: now(),
            };
            MOCK_TEMPLATES.push(template);
            return template;
        },
    });

    registerMockEndpoint({
        path: `${BASE}/:id`,
        method: 'PATCH',
        callback: ({ route_params, body }) =>
            Object.assign(findTemplate(route_params.id), body, {
                id: route_params.id,
                updated_at: now(),
            }),
    });

    registerMockEndpoint({
        path: `${BASE}/:id`,
        method: 'DELETE',
        callback: ({ route_params }) => {
            removeItem(MOCK_TEMPLATES, route_params.id);
            const mappings = MOCK_TEMPLATE_MAPPINGS.filter(
                (item) => item.template_id === route_params.id,
            );
            mappings.forEach((item) =>
                removeItem(MOCK_TEMPLATE_MAPPINGS, item.id),
            );
        },
    });

    registerMockEndpoint({
        path: `${BASE}/:id/draft`,
        method: 'DELETE',
        callback: ({ route_params }) => findTemplate(route_params.id),
    });

    registerMockEndpoint({
        path: `${BASE}/:id/approve`,
        method: 'POST',
        callback: ({ route_params }) =>
            Object.assign(findTemplate(route_params.id), {
                approved: true,
                approval_requested: false,
                approved_by_id: ACTIVE_USER.id,
                approved_by_name: ACTIVE_USER.name,
                approved_by_email: ACTIVE_USER.email,
                updated_at: now(),
            }),
    });

    registerMockEndpoint({
        path: `${BASE}/:id/request_approval`,
        method: 'POST',
        callback: ({ route_params }) => {
            Object.assign(findTemplate(route_params.id), {
                approval_requested: true,
                requested_by_id: ACTIVE_USER.id,
            });
        },
    });

    registerMockEndpoint({
        path: MAPPINGS,
        method: 'GET',
        page_size: MOCK_PAGE_SIZE,
        callback: ({ query_params }) =>
            MOCK_TEMPLATE_MAPPINGS.filter((item) =>
                ['control_system_id', 'zone_id', 'template_id'].every(
                    (key) =>
                        !query_params?.[key] || item[key] === query_params[key],
                ),
            ),
    });

    registerMockEndpoint({
        path: `${MAPPINGS}/:id`,
        method: 'GET',
        callback: ({ route_params }) =>
            findItem(MOCK_TEMPLATE_MAPPINGS, route_params.id, 'Mapping'),
    });

    registerMockEndpoint({
        path: MAPPINGS,
        method: 'POST',
        callback: ({ body }) => {
            const mapping = {
                schedule: null,
                ...body,
                id: mockId('template-mapping-'),
                created_at: now(),
                updated_at: now(),
            };
            MOCK_TEMPLATE_MAPPINGS.push(mapping);
            return mapping;
        },
    });

    registerMockEndpoint({
        path: `${MAPPINGS}/:id`,
        method: 'PATCH',
        callback: ({ route_params, body }) =>
            Object.assign(
                findItem(MOCK_TEMPLATE_MAPPINGS, route_params.id, 'Mapping'),
                body,
                { id: route_params.id, updated_at: now() },
            ),
    });

    registerMockEndpoint({
        path: `${MAPPINGS}/:id`,
        method: 'DELETE',
        callback: ({ route_params }) =>
            removeItem(MOCK_TEMPLATE_MAPPINGS, route_params.id),
    });
}

/**
 * Image generation, in mock mode.
 *
 * Jobs live in a closure so the long poll behaves the way the real one does:
 * the first request comes back queued, and candidates land one at a time a
 * moment later. Images point at media already in the mock library, so the
 * modal renders something real.
 */
interface MockImageGenRequest {
    candidates?: number;
    parent_job_id?: string;
    prompt?: string;
}

interface MockImageGenJobImage {
    state: 'done';
    index: number;
    upload_id: string;
    url: string;
    width: number;
    height: number;
    mime: string;
    item_id?: string;
}

interface MockImageGenJob {
    id: string;
    state: 'queued' | 'running' | 'done' | 'failed' | 'cancelled';
    kind: 'generate' | 'edit';
    provider: string;
    model: string;
    candidates: number;
    images_produced: number;
    parent_job_id?: string;
    version: number;
    prompt?: string;
    images: (MockImageGenJobImage | null)[];
    error_kind?: string;
    error_message?: string;
    created_at: number;
    finished_at?: number;
}

function registerMockSignageImageGen() {
    const IMAGE_GEN_JOBS: Record<string, MockImageGenJob> = {};
    const SAMPLE_IMAGES = MOCK_MEDIA.slice(0, 4).map((item) => item.id);

    const now = () => Math.floor(Date.now() / 1000);

    function makeJob(request: MockImageGenRequest, kind: 'generate' | 'edit') {
        const count = Math.min(Math.max(request.candidates || 2, 1), 4);
        const job: MockImageGenJob = {
            id: `signage-ai-job-${Object.keys(IMAGE_GEN_JOBS).length + 1}`,
            state: 'queued',
            kind,
            provider: 'OPENAI',
            model: 'gpt-image-2.5-sunburst',
            candidates: count,
            images_produced: 0,
            parent_job_id: request.parent_job_id,
            version: 0,
            prompt: request.prompt,
            images: Array.from({ length: count }, () => null),
            created_at: now(),
        };
        IMAGE_GEN_JOBS[job.id] = job;

        if (`${request.prompt}`.includes('trigger-moderation')) {
            setTimeout(() => {
                if (job.state === 'cancelled') return;
                job.state = 'failed';
                job.error_kind = 'moderation';
                job.error_message =
                    'The request was blocked by the safety system';
                job.version += 1;
            }, 600);
            return job;
        }

        job.state = 'running';
        for (let index = 0; index < count; index++) {
            setTimeout(
                () => {
                    if (job.state === 'cancelled') return;
                    const media_id =
                        SAMPLE_IMAGES[index % SAMPLE_IMAGES.length] ||
                        'upload-1';
                    job.images[index] = {
                        state: 'done',
                        index,
                        upload_id: media_id,
                        url: `/api/engine/v2/uploads/${media_id}/url`,
                        width: 2048,
                        height: 1152,
                        mime: 'image/jpeg',
                    };
                    job.images_produced += 1;
                    job.version += 1;
                    if (job.images_produced >= count) {
                        job.state = 'done';
                        job.finished_at = now();
                        job.version += 1;
                    }
                },
                800 + index * 500,
            );
        }
        return job;
    }

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/capabilities',
        method: 'GET',
        callback: () => ({
            enabled: true,
            providers: [
                {
                    id: 'signage-ai-provider-1',
                    name: 'Mock provider',
                    provider: 'OPENAI',
                    default_model: 'gpt-image-2.5-sunburst',
                    models: [
                        {
                            id: 'gpt-image-2.5-sunburst',
                            name: 'GPT Image 2.5 Sunburst',
                            generate: true,
                            edit: true,
                            enhance: true,
                            max_references: 16,
                            max_candidates: 4,
                            qualities: ['standard', 'high'],
                            aspect_ratios: ['16:9', '9:16', '1:1', '4:3'],
                        },
                    ],
                },
            ],
            default_provider_id: 'signage-ai-provider-1',
            aspect_ratios: ['16:9', '9:16', '1:1', '4:3'],
            qualities: ['standard', 'high'],
            max_candidates: 4,
            logo_layer: false,
            quota: { user_remaining_today: 42, domain_remaining_month: 900 },
        }),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/generate',
        method: 'POST',
        callback: (request) => makeJob(request.body || {}, 'generate'),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/edit',
        method: 'POST',
        callback: (request) => makeJob(request.body || {}, 'edit'),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/jobs',
        method: 'GET',
        callback: () => Object.values(IMAGE_GEN_JOBS),
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/jobs/:id',
        method: 'GET',
        callback: (request) => {
            const job = IMAGE_GEN_JOBS[request.route_params.id];
            if (!job) throw { status: 404, message: 'No such job' };
            return job;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/jobs/:id/cancel',
        method: 'POST',
        callback: (request) => {
            const job = IMAGE_GEN_JOBS[request.route_params.id];
            if (!job) throw { status: 404, message: 'No such job' };
            if (job.state === 'queued' || job.state === 'running') {
                job.state = 'cancelled';
                job.version += 1;
            }
            return job;
        },
    });

    registerMockEndpoint({
        path: '/api/engine/v2/signage/ai/jobs/:id/claim',
        method: 'POST',
        callback: (request) => {
            const job = IMAGE_GEN_JOBS[request.route_params.id];
            if (!job) throw { status: 404, message: 'No such job' };
            const entry = job.images.find(
                (image) => image?.upload_id === request.body?.upload_id,
            );
            if (entry) entry.item_id = request.body?.item_id;
            return job;
        },
    });
}
