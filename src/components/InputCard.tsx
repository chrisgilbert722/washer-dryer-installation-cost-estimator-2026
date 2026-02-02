import { WasherDryerInput } from '../logic/washerDryerCalculations';

interface InputCardProps {
    values: WasherDryerInput;
    onChange: (values: WasherDryerInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    const handleChange = (field: keyof WasherDryerInput, value: string) => {
        onChange({ ...values, [field]: value });
    };

    return (
        <div className="card">
            <div className="form-group">
                <label htmlFor="applianceType">Appliance Type</label>
                <select
                    id="applianceType"
                    value={values.applianceType}
                    onChange={(e) => handleChange('applianceType', e.target.value)}
                >
                    <option value="washer">Washer Only</option>
                    <option value="dryer">Dryer Only</option>
                    <option value="set">Washer + Dryer Set</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="location">Installation Location</label>
                <select
                    id="location"
                    value={values.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                >
                    <option value="existing">Existing Hookups</option>
                    <option value="new">New Location</option>
                </select>
            </div>

            {(values.applianceType === 'dryer' || values.applianceType === 'set') && (
                <div className="form-group">
                    <label htmlFor="dryerType">Dryer Hookup Type</label>
                    <select
                        id="dryerType"
                        value={values.dryerType}
                        onChange={(e) => handleChange('dryerType', e.target.value)}
                    >
                        <option value="electric">Electric Dryer</option>
                        <option value="gas">Gas Dryer</option>
                    </select>
                </div>
            )}

            {(values.applianceType === 'dryer' || values.applianceType === 'set') && (
                <div className="form-group">
                    <label htmlFor="venting">Venting Required</label>
                    <select
                        id="venting"
                        value={values.venting}
                        onChange={(e) => handleChange('venting', e.target.value)}
                    >
                        <option value="existing">Existing Vent</option>
                        <option value="new">New Vent Install</option>
                    </select>
                </div>
            )}

            <div className="form-group">
                <label htmlFor="stackingKit">Stacking Kit</label>
                <select
                    id="stackingKit"
                    value={values.stackingKit}
                    onChange={(e) => handleChange('stackingKit', e.target.value)}
                >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="oldUnitRemoval">Old Unit Removal</label>
                <select
                    id="oldUnitRemoval"
                    value={values.oldUnitRemoval}
                    onChange={(e) => handleChange('oldUnitRemoval', e.target.value)}
                >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="region">Region</label>
                <select
                    id="region"
                    value={values.region}
                    onChange={(e) => handleChange('region', e.target.value)}
                >
                    <option value="low">Low-Cost Area</option>
                    <option value="average">Average Cost Area</option>
                    <option value="high">High-Cost Metro</option>
                </select>
            </div>
        </div>
    );
}
