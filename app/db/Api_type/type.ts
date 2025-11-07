
interface demographicType {
    PhoneNumber: string,
    FirstName: string,
    LastName: string,
    Dateofbirth: string,
    Gender: string,

}

interface vitalType {
    Timestamp: string,
    Diastolic: string,
    Systolic: string,
    HeartRate: string,
    RespiratoryRate: string,
    Temperature: string,
    Oxygen: string,
    PulseRate: string
}

interface Vitals_Demographic_DataType {
    demographic: demographicType,
    vital: vitalType
}