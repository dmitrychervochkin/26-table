import "./table.scss";
import { USERS_DATA } from "../../usersData";
import { TableHeader, TableRow } from "./components";
import { useState } from "react";

type SortDirection = "null" | "down" | "up";

export const Table = () => {
    const [users, setUsers] = useState(USERS_DATA);
    const [sortState, setSortState] = useState<{
        column: number;
        direction: SortDirection;
    }>({
        column: -1,
        direction: "null",
    });

    const sortData = () => {
        const { column, direction } = sortState;
        if (direction === "null" || column === -1) return users;

        const keyMap: Record<number, keyof (typeof USERS_DATA)[0]> = {
            1: "name",
            2: "phone",
            3: "email",
            4: "date",
            5: "score",
            6: "country",
        };
        const key = keyMap[column];
        if (!key) return users;

        return [...users].sort((a, b) => {
            if (typeof a[key] === "number" && typeof b[key] === "number") {
                return direction === "up"
                    ? (b[key] as number) - (a[key] as number)
                    : (a[key] as number) - (b[key] as number);
            }
            return direction === "up"
                ? String(b[key]).localeCompare(String(a[key]))
                : String(a[key]).localeCompare(String(b[key]));
        });
    };

    const sortedUsers = sortData();

    const toggleCheck = (index: number) => {
        const newUsers = [...users];
        newUsers[index].check = !newUsers[index].check;
        setUsers(newUsers);
    };

    return (
        <table className="table">
            <thead>
                <TableHeader
                    sortState={sortState}
                    setSortState={setSortState}
                />
            </thead>
            <tbody>
                {sortedUsers.map((user) => (
                    <TableRow
                        key={user.email} 
                        user={user}
                        onToggle={() => toggleCheck(users.indexOf(user))}
                    />
                ))}
            </tbody>
        </table>
    );
};
