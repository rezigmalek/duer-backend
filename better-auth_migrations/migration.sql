
-- =====================================================
-- 1. Authentication Tables
-- =====================================================

-- les modifications que je dois faire sur la base de données sont les suivantes :
-- ALTER TABLE "user"
-- ADD COLUMN "twoFactorEnabled" boolean NOT NULL DEFAULT false;

--CREATE TABLE IF NOT EXISTS "twoFactor" (
    -- id uuid PRIMARY KEY,

    --"userId" text NOT NULL
        -- REFERENCES "user"(id) ON DELETE CASCADE,

    -- secret text NOT NULL,

    -- "backupCodes" text NOT NULL,

    -- verified boolean NOT NULL DEFAULT true,

    -- "failedVerificationCount" integer NOT NULL DEFAULT 0,

    -- "lockedUntil" timestamptz
-- );

-- CREATE TABLE audit_log (
    -- id uuid PRIMARY KEY,

    -- user_id text REFERENCES "user"(id)
    --     ON DELETE SET NULL,

    -- event_type varchar NOT NULL,

    -- entity_type varchar,

    -- entity_id text,

    -- description text,

    --ip_address varchar,

    --user_agent text,

    --status varchar NOT NULL,

    -- metadata jsonb,

    -- created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
-- );

--CREATE TABLE IF NOT EXISTS "profile" (
    --"userId" uuid PRIMARY KEY
        --REFERENCES "user"(id) ON DELETE CASCADE,

    --"accountType" text NOT NULL,

    --"unitId" uuid
    --    REFERENCES "unit"(id) ON DELETE SET NULL
--);

-- CREATE TABLE IF NOT EXISTS "invitation" (
    -- "id" uuid PRIMARY KEY,

    -- "email" text NOT NULL,

    -- "accountType" text NOT NULL,

    -- "unitId" uuid
    --    REFERENCES "unit"(id) ON DELETE SET NULL,

    -- "image" text,

    --"tokenHash" text NOT NULL,

    --"expiresAt" timestamptz NOT NULL,

    --"acceptedAt" timestamptz,

    --"createdBy" text NOT NULL
        --REFERENCES "user"(id) ON DELETE CASCADE,

    --"createdAt" timestamptz NOT NULL DEFAULT now()
--);
-- =====================================================

CREATE TABLE daira (
    id uuid PRIMARY KEY,
    name varchar NOT NULL,
    reference varchar NOT NULL
);

CREATE TABLE municipality (
    id uuid PRIMARY KEY,
    name varchar NOT NULL,
    reference varchar NOT NULL,
    daira_id uuid NOT NULL REFERENCES daira(id)
);

CREATE TABLE unit (
    id uuid PRIMARY KEY,
    name varchar NOT NULL,
    municipality_id uuid NOT NULL REFERENCES municipality(id),
    daira_id uuid NOT NULL REFERENCES daira(id)
);

-- =====================================================
-- 2. BETTER AUTH - USER
-- =====================================================

CREATE TABLE "user" (
    id text PRIMARY KEY,
    name text NOT NULL,
    email text NOT NULL UNIQUE,
    emailVerified boolean NOT NULL DEFAULT false,
    image text,
    createdAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 3. BETTER AUTH - SESSION
-- =====================================================

CREATE TABLE "session" (
    id text PRIMARY KEY,
    expiresAt timestamptz NOT NULL,
    token text NOT NULL UNIQUE,
    createdAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt timestamptz NOT NULL,
    ipAddress text,
    userAgent text,
    userId text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE
);

-- =====================================================
-- 4. BETTER AUTH - ACCOUNT
-- =====================================================

CREATE TABLE "account" (
    id text PRIMARY KEY,
    accountId text NOT NULL,
    providerId text NOT NULL,
    userId text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
    accessToken text,
    refreshToken text,
    idToken text,
    accessTokenExpiresAt timestamptz,
    refreshTokenExpiresAt timestamptz,
    scope text,
    password text,
    createdAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt timestamptz NOT NULL
);

-- =====================================================
-- 5. BETTER AUTH - VERIFICATION
-- =====================================================

CREATE TABLE "verification" (
    id text PRIMARY KEY,
    identifier text NOT NULL,
    value text NOT NULL,
    expiresAt timestamptz NOT NULL,
    createdAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updatedAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- 6. BR - PERIODS
-- =====================================================

CREATE TABLE bra (
    id uuid PRIMARY KEY,
    reference varchar NOT NULL,
    start_date timestamptz NOT NULL,
    end_date timestamptz NOT NULL,
    year integer NOT NULL,
    version integer NOT NULL,
    is_closed boolean NOT NULL DEFAULT false
);

CREATE TABLE brm (
    id uuid PRIMARY KEY,
    reference varchar NOT NULL,
    start_date timestamptz NOT NULL,
    end_date timestamptz NOT NULL,
    month_number integer NOT NULL,
    version integer NOT NULL,
    is_closed boolean NOT NULL DEFAULT false,
    bra_id uuid REFERENCES bra(id)
);

CREATE TABLE brh (
    id uuid PRIMARY KEY,
    reference varchar NOT NULL,
    start_date timestamptz NOT NULL,
    end_date timestamptz NOT NULL,
    week_number integer NOT NULL,
    version integer NOT NULL,
    is_closed boolean NOT NULL DEFAULT false,
    brm_id uuid REFERENCES brm(id)
);

-- =====================================================
-- 7. BRQ
-- =====================================================

CREATE TABLE brq (
    id uuid PRIMARY KEY,
    reference varchar NOT NULL,
    unit_id uuid NOT NULL REFERENCES unit(id),
    user_id text NOT NULL REFERENCES "user"(id),
    municipality_id uuid REFERENCES municipality(id),
    address text,
    date timestamptz NOT NULL,
    observation text,
    status varchar NOT NULL,
    photo_before text,
    photo_after text,
    brh_id uuid REFERENCES brh(id),
    brm_id uuid REFERENCES brm(id),
    bra_id uuid REFERENCES bra(id)
);

-- =====================================================
-- 8. TRAFFIC LIGHT SIGNAGE
-- =====================================================

CREATE TABLE traffic_light_signage (
    id uuid PRIMARY KEY,
    name varchar,
    state varchar,
    equipment_photo text,
    latitude double precision,
    longitude double precision,
    description text,
    intersection varchar,
    equipment_type varchar
);

-- =====================================================
-- 9. HORIZONTAL SIGNAGE
-- =====================================================

CREATE TABLE horizontal_signage (
    id uuid PRIMARY KEY,
    name varchar,
    state varchar,
    equipment_photo text,
    latitude double precision,
    longitude double precision,
    description text,
    marking_type varchar,
    product_nature varchar,
    marking_color varchar,
    band_width numeric,
    quantity integer
);

-- =====================================================
-- 10. VERTICAL SIGNAGE
-- =====================================================

CREATE TABLE vertical_signage (
    id uuid PRIMARY KEY,
    name varchar,
    state varchar,
    equipment_photo text,
    latitude double precision,
    longitude double precision,
    description text,
    reference varchar,
    category varchar,
    dimensions varchar,
    support varchar,
    intervention_type varchar,
    distinction varchar
);

-- =====================================================
-- 11. BUS SHELTER
-- =====================================================

CREATE TABLE bus_shelter (
    id uuid PRIMARY KEY,
    name varchar,
    state varchar,
    equipment_photo text,
    latitude double precision,
    longitude double precision,
    description text,
    reference varchar,
    furniture_type varchar,
    original_manager varchar,
    structure_state varchar,
    roof_state varchar,
    glass_panels_state varchar,
    polycarbonate_panels_state varchar,
    benches_state varchar
);

-- =====================================================
-- 12. SAFETY BARRIER
-- =====================================================

CREATE TABLE safety_barrier (
    id uuid PRIMARY KEY,
    name varchar,
    state varchar,
    equipment_photo text,
    latitude double precision,
    longitude double precision,
    description text,
    reference varchar,
    furniture_type varchar,
    material varchar,
    length_ml numeric,
    quantity integer,
    intervention_nature varchar
);

-- =====================================================
-- 13. BRQ - EQUIPMENT ASSOCIATION
-- =====================================================

CREATE TABLE brq_equipment (
    id uuid PRIMARY KEY,
    brq_id uuid NOT NULL REFERENCES brq(id) ON DELETE CASCADE,
    equipment_type varchar NOT NULL CHECK (
        equipment_type IN (
            'traffic_light_signage',
            'horizontal_signage',
            'vertical_signage',
            'bus_shelter',
            'safety_barrier'
        )
    ),
    equipment_id uuid NOT NULL,
    CONSTRAINT uq_brq_equipment
        UNIQUE (brq_id, equipment_type, equipment_id)
);

-- =====================================================
-- 14. HISTORY
-- =====================================================

CREATE TABLE history (
    id uuid PRIMARY KEY,
    user_id text NOT NULL REFERENCES "user"(id),
    element_id uuid NOT NULL,
    action varchar NOT NULL,
    element_reference varchar,
    element_type varchar NOT NULL,
    description text
);

-- =====================================================
-- 15. PERMISSION
-- =====================================================

CREATE TABLE permission (
    id uuid PRIMARY KEY,
    element_id uuid NOT NULL,
    element_type varchar NOT NULL,
    granted_by text NOT NULL REFERENCES "user"(id),
    granted_to text NOT NULL REFERENCES "user"(id),
    permission_type varchar NOT NULL
);

-- =====================================================
-- 16. BPU
-- =====================================================

CREATE TABLE bpu (
    id uuid PRIMARY KEY,
    name varchar NOT NULL,
    unit_price numeric NOT NULL
);

-- =====================================================
-- 17. PLANNED WORK
-- =====================================================

CREATE TABLE planned_work (
    id uuid PRIMARY KEY,
    name varchar NOT NULL,
    type varchar NOT NULL,
    planned_date timestamptz NOT NULL,
    municipality_id uuid REFERENCES municipality(id),
    daira_id uuid REFERENCES daira(id),
    unit_id uuid REFERENCES unit(id)
);

-- =====================================================
-- 18. PARTICIPANT
-- =====================================================

CREATE TABLE participant (
    id uuid PRIMARY KEY,
    username varchar NOT NULL,
    brq_id uuid NOT NULL REFERENCES brq(id) ON DELETE CASCADE,
    user_id text REFERENCES "user"(id),
    unit_id uuid REFERENCES unit(id),
    brq_reference varchar
);
