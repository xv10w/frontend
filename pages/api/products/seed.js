import dbConnect from '../../../backend/lib/mongodb';
import Product from '../../../backend/models/Product';
import inventory from '../../../backend/utils/inventory';
import { adminMiddleware } from '../../../backend/middleware/auth';

async function handler(req, res) {
    await dbConnect();

    try {
        // Seed database with initial inventory
        const count = await Product.countDocuments();

        if (count === 0) {
            // Remove id field from inventory items (MongoDB will generate _id)
            const productsToInsert = inventory.map(({ id, ...product }) => product);
            await Product.insertMany(productsToInsert);

            return res.status(200).json({
                success: true,
                message: `Seeded ${productsToInsert.length} products successfully`,
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Database already seeded',
        });
    } catch (error) {
        console.error('Seed error:', error);
        return res.status(500).json({
            success: false,
            message: 'Error seeding database',
            error: error.message,
        });
    }
}

// Protect with admin middleware
export default adminMiddleware(handler);
