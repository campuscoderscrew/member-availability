export type Availability = {
    available: boolean;
}


export type DayAvailability = {
    /**A basis is a 15-minute block, eg. 8:15 AM to 8:30 AM is a basis. Multiple basis items are referred to as "bases"*/
    /**Basis availability is an array of bases throughout the day
     * Since there are 24 hours in a day and each hour has 4 bases, there are 96 bases within a day.
     * Although BasisAvailability has type array, the array should have 96 basis elements at all times
     */
    BasisAvailability: Availability[];
}

export type Person =  {
    firstName: string;
    lastName: string;
    /** A DayAvailability object for each day of the week */
    weeklyAvailability: [DayAvailability, DayAvailability, DayAvailability, DayAvailability, DayAvailability, DayAvailability, DayAvailability];
}