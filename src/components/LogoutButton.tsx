
import { useLogout } from "@/hooks/auth/useLogout";
import { Button } from "./ui/button";


export default function LogoutButton() {

    const logoutMutation = useLogout()

    const handleLogout = () => {
        logoutMutation.mutate()
    }

    return (
        <Button variant="destructive" size="sm" onClick={handleLogout} className="cursor-pointer" disabled={logoutMutation.isPending}>
            Logout
        </Button>
    )
}
