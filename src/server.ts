import express, { Request, Response } from "express"
import { initDB } from "./db/db";
import { userRoute } from "./modules/users/user.route";
import { authRoute } from "./modules/auth/auth.route";
import { vehicleRoute } from "./modules/vehicles/vehicle.route";
import { bookingRoute } from "./modules/bookings/booking.route";

const app = express()
const port = 3000

app.use(express.json())
initDB()

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

app.use("/api/v1/users", userRoute)
app.use("/api/v1/auth/signin", authRoute);
app.use("/api/v1/vehicles", vehicleRoute)
app.use("/api/v1/bookings", bookingRoute)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
