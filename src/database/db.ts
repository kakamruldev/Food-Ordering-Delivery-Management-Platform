import config from "../config/config";
import { Pool } from "pg";

export const pool = new Pool({
  connectionString: config.connectionString,
});

export const initDB = async () => {
  try {
    
      // =================== Users ===================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            name VARCHAR(150) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            phone VARCHAR(20) NOT NULL,
            role VARCHAR(20) DEFAULT 'customer' CHECK (role IN('customer','restaurant_owner','delivery_agent','admin')),
            is_active BOOLEAN DEFAULT TRUE,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )
            `),
      // =============== Restaurants ===============
      await pool.query(`
    CREATE TABLE IF NOT EXISTS restaurants(
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        owner_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
        name VARCHAR(200) NOT NULL,
        description TEXT,
        image_url TEXT,
        phone VARCHAR(20),
        email VARCHAR(255) UNIQUE NOT NULL,
        address TEXT NOT NULL,
        city VARCHAR(100),
        is_approved BOOLEAN DEFAULT FALSE,
        rejection_reason TEXT,
        is_open BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
        )
              `),
      // ============== menu_categories ============
      await pool.query(`
    CREATE TABLE IF NOT EXISTS menu_categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE (restaurant_id, name)
    )
`),
      // ============== menu_items==================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS menu_items (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
        category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
        name VARCHAR(200) NOT NULL,
        description TEXT,
        image_url TEXT,
        price NUMERIC(12,2) NOT NULL CHECK (price > 0),
        is_available BOOLEAN DEFAULT TRUE,
        preparation_time INTEGER CHECK (preparation_time > 0),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      // ================= Address =================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS addresses (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        label VARCHAR(50) NOT NULL,
        recipient_name VARCHAR(150) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        address_line TEXT NOT NULL,
        city VARCHAR(100) NOT NULL,
        postal_code VARCHAR(20),
        latitude NUMERIC(10,7),
        longitude NUMERIC(10,7),
        is_default BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
        )
        `),
      // ================= Carts ===================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS carts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_id UUID NOT NULL REFERENCES users(id),
      restaurant_id UUID NOT NULL REFERENCES restaurants(id),
      status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'converted', 'abandoned')),
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
          );
        `),
      // ============== Carts Items ================
      await pool.query(` 
    CREATE TABLE IF NOT EXISTS cart_items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      cart_id UUID NOT NULL REFERENCES carts(id) ON DELETE CASCADE,
      menu_item_id UUID NULL,
      quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW(),
      UNIQUE (cart_id, menu_item_id)
          );
        `),
      // ================= orders ==================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_number VARCHAR(50) UNIQUE NOT NULL,
        customer_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
        restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE RESTRICT,
        address_id UUID REFERENCES addresses(id) ON DELETE SET NULL,
        status VARCHAR(30) DEFAULT 'pending'
            CHECK (status IN (
                'pending',
                'confirmed',
                'preparing',
                'ready_for_pickup',
                'out_for_delivery',
                'delivered',
                'cancelled'
            )),
        payment_status VARCHAR(20) DEFAULT 'pending'
            CHECK (payment_status IN (
                'pending',
                'paid',
                'failed',
                'refunded'
            )),
        subtotal NUMERIC(12,2) NOT NULL CHECK (subtotal >= 0),
        delivery_fee NUMERIC(12,2) DEFAULT 0 CHECK (delivery_fee >= 0),
        tax NUMERIC(12,2) DEFAULT 0 CHECK (tax >= 0),
        total_amount NUMERIC(12,2) NOT NULL CHECK (total_amount >= 0),
        delivery_address TEXT NOT NULL,
        delivery_phone VARCHAR(20) NOT NULL,
        special_instructions TEXT,
        placed_at TIMESTAMPTZ DEFAULT NOW(),
        delivered_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      //=============== order_items ================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        menu_item_id UUID NOT NULL REFERENCES menu_items(id) ON DELETE RESTRICT,
        item_name VARCHAR(200) NOT NULL,
        item_price NUMERIC(12,2) NOT NULL CHECK (item_price >= 0),
        quantity INTEGER NOT NULL CHECK (quantity > 0),
        subtotal NUMERIC(12,2) NOT NULL CHECK (subtotal >= 0),
        created_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      // ========= delivery_assignments ============
      await pool.query(`
    CREATE TABLE IF NOT EXISTS delivery_assignments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
        delivery_agent_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
        status VARCHAR(30) DEFAULT 'assigned'
            CHECK (status IN (
                'assigned',
                'accepted',
                'picked_up',
                'in_transit',
                'delivered',
                'cancelled'
            )),
        assigned_at TIMESTAMPTZ DEFAULT NOW(),
        accepted_at TIMESTAMPTZ,
        picked_up_at TIMESTAMPTZ,
        delivered_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      // ================ Payment ==================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS payments (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
        transaction_id VARCHAR(255) UNIQUE,
        payment_method VARCHAR(30) NOT NULL
            CHECK (payment_method IN (
                'cash',
                'cash_on_delivery',
                'card',
                'mobile_banking',
                'online'
            )),
        amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
        status VARCHAR(20) DEFAULT 'pending'
            CHECK (status IN (
                'pending',
                'successful',
                'failed',
                'refunded'
            )),
        paid_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      // ================= reviews =================
      await pool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE RESTRICT,
        customer_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
        restaurant_id UUID NOT NULL REFERENCES restaurants(id) ON DELETE RESTRICT,
        rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
        comment TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE (order_id)
    )
`),
      // =========== delivery_agent_profiles =======
      await pool.query(`
    CREATE TABLE IF NOT EXISTS delivery_agent_profiles (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        vehicle_type VARCHAR(50),
        vehicle_number VARCHAR(50),
        is_approved BOOLEAN DEFAULT FALSE,
        is_available BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      // ============ delivery_locations ===========
      await pool.query(`
    CREATE TABLE IF NOT EXISTS delivery_locations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        delivery_agent_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        latitude NUMERIC(10,7) NOT NULL CHECK (latitude BETWEEN -90 AND 90),
        longitude NUMERIC(10,7) NOT NULL CHECK (longitude BETWEEN -180 AND 180),
        recorded_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      // =========== order_status_history ==========
      await pool.query(`
    CREATE TABLE IF NOT EXISTS order_status_history (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        status VARCHAR(30) NOT NULL
            CHECK (status IN (
                'pending',
                'confirmed',
                'preparing',
                'ready_for_pickup',
                'out_for_delivery',
                'delivered',
                'cancelled'
            )),
        changed_by UUID REFERENCES users(id) ON DELETE SET NULL,
        note TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
    )
`),
      console.log("database connected!")
    
  } catch (error) {
    console.log(error);
  }
};
