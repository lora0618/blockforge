import { registerBlockType } from '@wordpress/blocks';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { 
	PanelBody, 
	ToggleControl, 
	TextControl,
	ColorPicker,
	Card,
	CardBody,
	TimePicker
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import './editor.scss';
import './style.scss';

registerBlockType('blockforge/business-hours', {
	edit: (props) => {
		const { attributes, setAttributes } = props;
		const { 
			hours, 
			isRtl, 
			enableShabbat,
			shabbatStartTime,
			shabbatEndTime,
			showStatus,
			statusOpenText,
			statusOpenTextHe,
			statusClosedText,
			statusClosedTextHe,
			closedText,
			closedTextHe,
			accentColor
		} = attributes;

		const blockProps = useBlockProps({
			className: `blockforge-business-hours ${isRtl ? 'is-rtl' : 'is-ltr'}`
		});

		const updateHours = (dayCode, field, value) => {
			const updatedHours = hours.map(hour => 
				hour.dayCode === dayCode ? { ...hour, [field]: value } : hour
			);
			setAttributes({ hours: updatedHours });
		};

		const getCurrentStatus = () => {
			const now = new Date();
			const currentDay = now.getDay();
			const currentTime = now.getHours() * 60 + now.getMinutes();

			if (enableShabbat) {
				const [shabbatStartHour, shabbatStartMin] = shabbatStartTime.split(':').map(Number);
				const [shabbatEndHour, shabbatEndMin] = shabbatEndTime.split(':').map(Number);
				const shabbatStart = shabbatStartHour * 60 + shabbatStartMin;
				const shabbatEnd = shabbatEndHour * 60 + shabbatEndMin;

				if (currentDay === 5 && currentTime >= shabbatStart) {
					return false;
				}
				if (currentDay === 6) {
					return false;
				}
				if (currentDay === 0 && currentTime < shabbatEnd) {
					return false;
				}
			}

			const dayIndex = currentDay === 0 ? 6 : currentDay - 1;
			const todayHours = hours[dayIndex];

			if (todayHours.closed) {
				return false;
			}

			const [openHour, openMin] = todayHours.open.split(':').map(Number);
			const [closeHour, closeMin] = todayHours.close.split(':').map(Number);
			const openTime = openHour * 60 + openMin;
			const closeTime = closeHour * 60 + closeMin;

			return currentTime >= openTime && currentTime < closeTime;
		};

		const isOpen = getCurrentStatus();

		return (
			<>
				<InspectorControls>
					<PanelBody title={__('Settings', 'blockforge')} initialOpen={true}>
						<ToggleControl
							label={__('RTL Mode (Hebrew)', 'blockforge')}
							checked={isRtl}
							onChange={(value) => setAttributes({ isRtl: value })}
						/>
						<ToggleControl
							label={__('Show Current Status', 'blockforge')}
							checked={showStatus}
							onChange={(value) => setAttributes({ showStatus: value })}
						/>
						<ToggleControl
							label={__('Enable Shabbat Support', 'blockforge')}
							help={__('Automatically close from Friday evening to Saturday evening', 'blockforge')}
							checked={enableShabbat}
							onChange={(value) => setAttributes({ enableShabbat: value })}
						/>
					</PanelBody>

					{enableShabbat && (
						<PanelBody title={__('Shabbat Times', 'blockforge')} initialOpen={false}>
							<TextControl
								label={__('Shabbat Start (Friday)', 'blockforge')}
								help={__('Time format: HH:MM (e.g., 18:00)', 'blockforge')}
								value={shabbatStartTime}
								onChange={(value) => setAttributes({ shabbatStartTime: value })}
								type="time"
							/>
							<TextControl
								label={__('Shabbat End (Saturday)', 'blockforge')}
								help={__('Time format: HH:MM (e.g., 19:00)', 'blockforge')}
								value={shabbatEndTime}
								onChange={(value) => setAttributes({ shabbatEndTime: value })}
								type="time"
							/>
						</PanelBody>
					)}

					<PanelBody title={__('Text Labels', 'blockforge')} initialOpen={false}>
						<TextControl
							label={__('Open Status (English)', 'blockforge')}
							value={statusOpenText}
							onChange={(value) => setAttributes({ statusOpenText: value })}
						/>
						<TextControl
							label={__('Open Status (Hebrew)', 'blockforge')}
							value={statusOpenTextHe}
							onChange={(value) => setAttributes({ statusOpenTextHe: value })}
						/>
						<TextControl
							label={__('Closed Status (English)', 'blockforge')}
							value={statusClosedText}
							onChange={(value) => setAttributes({ statusClosedText: value })}
						/>
						<TextControl
							label={__('Closed Status (Hebrew)', 'blockforge')}
							value={statusClosedTextHe}
							onChange={(value) => setAttributes({ statusClosedTextHe: value })}
						/>
						<TextControl
							label={__('Closed Day (English)', 'blockforge')}
							value={closedText}
							onChange={(value) => setAttributes({ closedText: value })}
						/>
						<TextControl
							label={__('Closed Day (Hebrew)', 'blockforge')}
							value={closedTextHe}
							onChange={(value) => setAttributes({ closedTextHe: value })}
						/>
					</PanelBody>

					<PanelBody title={__('Colors', 'blockforge')} initialOpen={false}>
						<Card>
							<CardBody>
								<p><strong>{__('Accent Color', 'blockforge')}</strong></p>
								<ColorPicker
									color={accentColor}
									onChange={(value) => setAttributes({ accentColor: value })}
								/>
							</CardBody>
						</Card>
					</PanelBody>

					{hours.map((hour) => (
						<PanelBody 
							key={hour.dayCode}
							title={isRtl ? hour.dayHe : hour.day}
							initialOpen={false}
						>
							<ToggleControl
								label={__('Closed', 'blockforge')}
								checked={hour.closed}
								onChange={(value) => updateHours(hour.dayCode, 'closed', value)}
							/>
							{!hour.closed && (
								<>
									<TextControl
										label={__('Opening Time', 'blockforge')}
										value={hour.open}
										onChange={(value) => updateHours(hour.dayCode, 'open', value)}
										type="time"
									/>
									<TextControl
										label={__('Closing Time', 'blockforge')}
										value={hour.close}
										onChange={(value) => updateHours(hour.dayCode, 'close', value)}
										type="time"
									/>
								</>
							)}
						</PanelBody>
					))}
				</InspectorControls>

				<div 
					{...blockProps}
					style={{
						'--bf-hours-accent': accentColor
					}}
				>
					{showStatus && (
						<div className={`blockforge-business-hours__status blockforge-business-hours__status--${isOpen ? 'open' : 'closed'}`}>
							<span className="blockforge-business-hours__status-indicator"></span>
							<span className="blockforge-business-hours__status-text">
								{isOpen 
									? (isRtl ? statusOpenTextHe : statusOpenText)
									: (isRtl ? statusClosedTextHe : statusClosedText)
								}
							</span>
						</div>
					)}

					<div className="blockforge-business-hours__list">
						{hours.map((hour) => (
							<div key={hour.dayCode} className="blockforge-business-hours__row">
								<span className="blockforge-business-hours__day">
									{isRtl ? hour.dayHe : hour.day}
								</span>
								<span className="blockforge-business-hours__time">
									{hour.closed 
										? (isRtl ? closedTextHe : closedText)
										: `${hour.open} - ${hour.close}`
									}
								</span>
							</div>
						))}
					</div>

					{enableShabbat && (
						<div className="blockforge-business-hours__shabbat-note">
							{isRtl 
								? `* סגור בשבת מ-${shabbatStartTime} עד ${shabbatEndTime}`
								: `* Closed for Shabbat from ${shabbatStartTime} until ${shabbatEndTime}`
							}
						</div>
					)}
				</div>
			</>
		);
	},

	save: ({ attributes }) => {
		const { 
			hours, 
			isRtl,
			enableShabbat,
			shabbatStartTime,
			shabbatEndTime,
			showStatus,
			statusOpenText,
			statusOpenTextHe,
			statusClosedText,
			statusClosedTextHe,
			closedText,
			closedTextHe,
			accentColor
		} = attributes;

		const blockProps = useBlockProps.save({
			className: `blockforge-business-hours ${isRtl ? 'is-rtl' : 'is-ltr'}`,
			'data-enable-shabbat': enableShabbat,
			'data-shabbat-start': shabbatStartTime,
			'data-shabbat-end': shabbatEndTime,
			'data-show-status': showStatus,
			'data-status-open': isRtl ? statusOpenTextHe : statusOpenText,
			'data-status-closed': isRtl ? statusClosedTextHe : statusClosedText
		});

		return (
			<div 
				{...blockProps}
				style={{
					'--bf-hours-accent': accentColor
				}}
			>
				{showStatus && (
					<div className="blockforge-business-hours__status" data-status-container>
						<span className="blockforge-business-hours__status-indicator"></span>
						<span className="blockforge-business-hours__status-text"></span>
					</div>
				)}

				<div className="blockforge-business-hours__list">
					{hours.map((hour) => (
						<div key={hour.dayCode} className="blockforge-business-hours__row" data-day={hour.dayCode}>
							<span className="blockforge-business-hours__day">
								{isRtl ? hour.dayHe : hour.day}
							</span>
							<span className="blockforge-business-hours__time">
								{hour.closed 
									? (isRtl ? closedTextHe : closedText)
									: `${hour.open} - ${hour.close}`
								}
							</span>
						</div>
					))}
				</div>

				{enableShabbat && (
					<div className="blockforge-business-hours__shabbat-note">
						{isRtl 
							? `* סגור בשבת מ-${shabbatStartTime} עד ${shabbatEndTime}`
							: `* Closed for Shabbat from ${shabbatStartTime} until ${shabbatEndTime}`
						}
					</div>
				)}
			</div>
		);
	}
});
