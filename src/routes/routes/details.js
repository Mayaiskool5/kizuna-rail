import { getRouteById, getSchedulesByRoute } from '../../models/model.js';
import { getMonthAbrev } from '../../includes/helpers.js';

export default async (req, res) => {
    const { routeId } = req.params;
    const details = await getRouteById(routeId);
    details.schedules = await getSchedulesByRoute(routeId);

    const operatingMonthNames = details.operatingMonthNames
    ? getMonthAbrev(details.operatingMonths)
    : [];

    // TODO: getCompleteRouteDetails instead

    res.render('routes/details', { 
        title: 'Route Details',
        details: {
            ...details,
            operatingMonths: operatingMonthNames
        }
    });
};

export const getDetails = async (req, res) => {
  const details = await fetchDetails(req.params.id); // Assume this creates your details object

  // 1. Pull out operatingMonths (e.g., [1, 2, 3])
  const { operatingMonths } = details;

  // 2. Create new array of abbreviations (e.g., ["Jan", "Feb", "Mar"])
  const operatingMonthsAbbr = operatingMonths.map(getMonthAbbreviation);

  // 3. Pass the new variable to the view
  res.render('details', { 
    details, 
    operatingMonthsAbbr // New variable for the view
  });
};