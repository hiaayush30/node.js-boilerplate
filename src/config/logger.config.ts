import winston, { format, createLogger, transports } from "winston";

const { combine, timestamp, label, printf } = format;


const customFormat = printf(({ level, message, timestamp }) => {
    return `${timestamp} : ${level} : ${message}`
    // label => which module or folder the error came from
    // level => severity of the error
    // message => actual message
})

const logger = createLogger({
    format:combine(
        timestamp({format:"YYYY-MM-DD HH:mm:ss"}),
        customFormat
    ),
    transports:[   // streams where you want the logs to end up
        new transports.Console(),  // print to console
        new transports.File({filename:"combined.log"}) // not separating logss for now
    ]
})

export default logger;